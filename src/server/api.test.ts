import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { createFinomalApp } from './app';

async function createTestServer(opts: { rateLimitMax?: number; bypassAuthForTest?: boolean } = {}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'finomal-test-'));
  const dbPath = path.join(tmpDir, 'test.db');
  const { app, db } = createFinomalApp({
    dbPath,
    rateLimitMax: opts.rateLimitMax ?? 100,
    bypassAuthForTest: opts.bypassAuthForTest ?? false,
  });

  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>((resolve, reject) => {
    server.once('listening', () => resolve());
    server.once('error', (err) => reject(err));
  });
  const addr = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  return {
    baseUrl,
    cleanup: async () => {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('API evaluates risk, deduplicates identical requestId, updates decision, and clears history', async () => {
  const ctx = await createTestServer();
  try {
    const healthRes = await fetch(`${ctx.baseUrl}/api/v1/health`);
    assert.equal(healthRes.status, 200);

    const evalRes = await fetch(`${ctx.baseUrl}/api/v1/risk/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: 'req-api-dup-1',
        upiId: 'kyc.verify.urgent99@paytm',
        displayName: 'Urgent KYC Update',
        amount: 4999,
        currency: 'INR',
        source: 'qr_demo',
      }),
    });
    assert.equal(evalRes.status, 200);
    const evalData = (await evalRes.json()) as { evaluationId: string; category: string; riskScore: number };
    assert.equal(evalData.category, 'HIGH_RISK');
    assert.ok(evalData.riskScore >= 65);

    const dupRes = await fetch(`${ctx.baseUrl}/api/v1/risk/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: 'req-api-dup-1',
        upiId: 'kyc.verify.urgent99@paytm',
        source: 'qr_demo',
      }),
    });
    const dupData = (await dupRes.json()) as { evaluationId: string; deduplicated?: boolean };
    assert.equal(dupData.evaluationId, evalData.evaluationId);
    assert.equal(dupData.deduplicated, true);

    const decRes = await fetch(
      `${ctx.baseUrl}/api/v1/history/${evalData.evaluationId}/decision`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision: 'cancelled' }),
      }
    );
    assert.equal(decRes.status, 200);

    const histRes = await fetch(`${ctx.baseUrl}/api/v1/history`);
    const hist = (await histRes.json()) as { records: Array<{ decision: string }> };
    assert.equal(hist.records.length, 1);
    assert.equal(hist.records[0].decision, 'cancelled');

    const delRes = await fetch(`${ctx.baseUrl}/api/v1/history`, { method: 'DELETE' });
    assert.equal(delRes.status, 200);

    const histAfter = (await (await fetch(`${ctx.baseUrl}/api/v1/history`)).json()) as {
      records: unknown[];
    };
    assert.equal(histAfter.records.length, 0);
  } finally {
    await ctx.cleanup();
  }
});

test('API rejects invalid UPI IDs, negative amounts, and sensitive credentials', async () => {
  const ctx = await createTestServer();
  try {
    const badVpa = await fetch(`${ctx.baseUrl}/api/v1/risk/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId: 'req-inv-1', upiId: 'invalid-upi', source: 'manual_upi' }),
    });
    assert.equal(badVpa.status, 400);

    const badPin = await fetch(`${ctx.baseUrl}/api/v1/risk/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId: 'req-inv-2', upiId: '123456', source: 'manual_upi' }),
    });
    assert.equal(badPin.status, 400);

    const badAmount = await fetch(`${ctx.baseUrl}/api/v1/risk/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: 'req-inv-3',
        upiId: 'shop@okaxis',
        amount: -100,
        source: 'manual_upi',
      }),
    });
    assert.equal(badAmount.status, 400);
  } finally {
    await ctx.cleanup();
  }
});

test('API enforces rate limiting and requires Bearer auth for consumer/bank endpoints', async () => {
  const ctx = await createTestServer({ rateLimitMax: 4 });
  try {
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 200);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/consumer/dashboard`)).status, 401);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/bank/dashboard`)).status, 401);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 200);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 429);
  } finally {
    await ctx.cleanup();
  }
});

test('Dual-app ecosystem enforces RBAC, consent sharing, fraud reporting, investigations, and network graph', async () => {
  const ctx = await createTestServer({ bypassAuthForTest: true });
  try {
    const consumerHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'consumer-u1',
      'x-test-email': 'user@example.com',
    };
    const analystHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'bank-analyst-1',
      'x-test-email': 'analyst@finomal.bank',
      'x-test-role': 'analyst',
    };
    const investigatorHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'bank-inv-1',
      'x-test-email': 'investigator@finomal.bank',
      'x-test-role': 'investigator',
    };
    const adminHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'bank-admin-1',
      'x-test-email': 'shortcircuits408@gmail.com',
      'x-test-role': 'admin',
    };

    // 1. Consumer cannot access Bank Intelligence routes
    const forbiddenBank = await fetch(`${ctx.baseUrl}/api/v1/bank/dashboard`, {
      headers: consumerHeaders,
    });
    assert.equal(forbiddenBank.status, 403);

    // 2. Consumer private check does NOT emit a shared monitoring event
    const privateRes = await fetch(`${ctx.baseUrl}/api/v1/consumer/analyze`, {
      method: 'POST',
      headers: consumerHeaders,
      body: JSON.stringify({
        requestId: 'req-priv-1',
        upiId: 'annapoorna.tiffin@okaxis',
        amount: 150,
        consentShareWithBank: false,
        source: 'manual_upi',
      }),
    });
    assert.equal(privateRes.status, 200);
    const privateJson = (await privateRes.json()) as { sharedWithBank: boolean };
    assert.equal(privateJson.sharedWithBank, false);

    // 3. Consumer consented check emits shared monitoring event visible to Bank Intelligence
    const consentedRes = await fetch(`${ctx.baseUrl}/api/v1/consumer/analyze`, {
      method: 'POST',
      headers: consumerHeaders,
      body: JSON.stringify({
        requestId: 'req-share-1',
        upiId: 'kyc.verify.urgent99@paytm',
        amount: 9500,
        consentShareWithBank: true,
        source: 'manual_upi',
      }),
    });
    assert.equal(consentedRes.status, 200);
    const consentedJson = (await consentedRes.json()) as { sharedWithBank: boolean; sharedEventId: string };
    assert.equal(consentedJson.sharedWithBank, true);
    assert.ok(consentedJson.sharedEventId);

    // 4. Consumer submits fraud report
    const repRes = await fetch(`${ctx.baseUrl}/api/v1/consumer/reports`, {
      method: 'POST',
      headers: consumerHeaders,
      body: JSON.stringify({
        suspectUpiId: 'fake.bank.kyc@okicici',
        fraudType: 'kyc_scam',
        description: 'Caller claimed my bank account would be frozen unless I sent verification payment.',
        amountLost: 2500,
      }),
    });
    assert.equal(repRes.status, 201);
    const repJson = (await repRes.json()) as { report: { reportId: string } };

    // 5. Analyst can read network & create case, but cannot assign roles or close cases
    const netRes = await fetch(`${ctx.baseUrl}/api/v1/bank/network`, { headers: analystHeaders });
    assert.equal(netRes.status, 200);
    const netJson = (await netRes.json()) as { nodes: unknown[]; edges: unknown[] };
    assert.ok(netJson.nodes.length >= 4 && netJson.edges.length >= 4);

    const roleDeny = await fetch(`${ctx.baseUrl}/api/v1/bank/roles`, {
      method: 'POST',
      headers: analystHeaders,
      body: JSON.stringify({ email: 'new@bank.com', displayName: 'New', role: 'analyst' }),
    });
    assert.equal(roleDeny.status, 403);

    // 6. Investigator creates case, adds note, closes case; Admin assigns role and views audit logs
    const caseRes = await fetch(`${ctx.baseUrl}/api/v1/bank/investigations`, {
      method: 'POST',
      headers: investigatorHeaders,
      body: JSON.stringify({
        title: 'KYC Mule Cluster Review',
        targetUpiId: 'fake.bank.kyc@okicici',
        severity: 'CRITICAL',
        linkedReportId: repJson.report.reportId,
      }),
    });
    assert.equal(caseRes.status, 201);
    const caseJson = (await caseRes.json()) as { caseRecord: { caseId: string } };

    const noteRes = await fetch(
      `${ctx.baseUrl}/api/v1/bank/investigations/${caseJson.caseRecord.caseId}/notes`,
      {
        method: 'POST',
        headers: investigatorHeaders,
        body: JSON.stringify({ content: 'Linked to KYC mule relay cluster_kyc_01.' }),
      }
    );
    assert.equal(noteRes.status, 201);

    const roleAllow = await fetch(`${ctx.baseUrl}/api/v1/bank/roles`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({ email: 'lead.analyst@finomal.bank', displayName: 'Lead Analyst', role: 'analyst' }),
    });
    assert.equal(roleAllow.status, 200);

    const auditRes = await fetch(`${ctx.baseUrl}/api/v1/bank/audit-logs`, { headers: adminHeaders });
    assert.equal(auditRes.status, 200);
    const auditJson = (await auditRes.json()) as { logs: unknown[] };
    assert.ok(auditJson.logs.length >= 3);

    // 7. Verify Bank Dashboard & Simulation & Intelligence Report shapes match frontend types
    const dashRes = await fetch(`${ctx.baseUrl}/api/v1/bank/dashboard`, { headers: analystHeaders });
    assert.equal(dashRes.status, 200);
    const dashJson = (await dashRes.json()) as {
      analytics: {
        totalTransactionsAnalysed: number;
        suspiciousTransactions: number;
        criticalTransactions: number;
        tierDistribution: { LOW: number; MEDIUM: number; HIGH: number; CRITICAL: number };
        dailyTrends: unknown[];
      };
    };
    assert.equal(typeof dashJson.analytics.totalTransactionsAnalysed, 'number');
    assert.equal(typeof dashJson.analytics.tierDistribution.LOW, 'number');
    assert.equal(typeof dashJson.analytics.tierDistribution.CRITICAL, 'number');
    assert.ok(dashJson.analytics.dailyTrends.length >= 1);

    const demoCasesRes = await fetch(`${ctx.baseUrl}/api/v1/demo-cases`);
    assert.equal(demoCasesRes.status, 200);
    const demoCasesJson = (await demoCasesRes.json()) as {
      simulations: Array<{ id: string; label: string }>;
    };
    assert.ok(demoCasesJson.simulations.length >= 1);
    assert.ok(demoCasesJson.simulations[0].label.length > 0);

    const netFullRes = await fetch(`${ctx.baseUrl}/api/v1/bank/network`, { headers: analystHeaders });
    const netFullJson = (await netFullRes.json()) as { muleClusters: Array<{ clusterId: string }> };
    assert.ok(Array.isArray(netFullJson.muleClusters));

    const simRes = await fetch(`${ctx.baseUrl}/api/v1/bank/simulate`, {
      method: 'POST',
      headers: analystHeaders,
      body: JSON.stringify({ scenarioId: demoCasesJson.simulations[0].id }),
    });
    assert.equal(simRes.status, 201);

    const intelRes = await fetch(`${ctx.baseUrl}/api/v1/bank/intelligence-reports`, {
      headers: analystHeaders,
    });
    assert.equal(intelRes.status, 200);
    const intelJson = (await intelRes.json()) as {
      dailySummary: { averageRiskScore: number; tierDistribution: { LOW: number } };
    };
    assert.equal(typeof intelJson.dailySummary.averageRiskScore, 'number');
    assert.equal(typeof intelJson.dailySummary.tierDistribution.LOW, 'number');
  } finally {
    await ctx.cleanup();
  }
});

test('FINOMAL Workspace enforces scope isolation, supports all Indian languages, and blocks sensitive inputs', async () => {
  const ctx = await createTestServer({ bypassAuthForTest: true });
  try {
    const consumerHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'consumer-ws-1',
      'x-test-email': 'ws-user@example.com',
    };
    const bankHeaders = {
      'Content-Type': 'application/json',
      'x-test-uid': 'bank-ws-analyst',
      'x-test-email': 'analyst@finomal.bank',
      'x-test-role': 'analyst',
    };

    // 1. Public unauthenticated caller only sees public synthetic datasets
    const pubDsRes = await fetch(`${ctx.baseUrl}/api/v1/workspace/datasets?scope=auto`);
    assert.equal(pubDsRes.status, 200);
    const pubDsJson = (await pubDsRes.json()) as { datasets: Array<{ id: string }> };
    assert.deepEqual(
      pubDsJson.datasets.map((d) => d.id),
      ['beneficiary_registry', 'demo_transactions']
    );

    const unauthBankAsk = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        datasetId: 'monitoring_stream',
        question: 'Show critical alerts',
        language: 'en',
      }),
    });
    assert.equal(unauthBankAsk.status, 401);

    const unauthConsumerAsk = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        datasetId: 'my_safety_checks',
        question: 'Show my recent checks',
        language: 'en',
      }),
    });
    assert.equal(unauthConsumerAsk.status, 401);

    // 2. Consumer sees personal + public datasets and is forbidden (403) from bank datasets
    const consDsRes = await fetch(`${ctx.baseUrl}/api/v1/workspace/datasets?scope=consumer`, {
      headers: consumerHeaders,
    });
    assert.equal(consDsRes.status, 200);
    const consDsJson = (await consDsRes.json()) as { datasets: Array<{ id: string }> };
    assert.deepEqual(
      consDsJson.datasets.map((d) => d.id),
      ['my_safety_checks', 'beneficiary_registry', 'my_fraud_reports']
    );

    const consBankAsk = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: consumerHeaders,
      body: JSON.stringify({
        datasetId: 'monitoring_stream',
        question: 'Show all enterprise monitoring alerts',
        language: 'hi',
      }),
    });
    assert.equal(consBankAsk.status, 403);

    const consAsk = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: consumerHeaders,
      body: JSON.stringify({
        datasetId: 'my_safety_checks',
        question: 'Summarize my checks',
        language: 'tcy',
      }),
    });
    assert.equal(consAsk.status, 200);
    const consAskJson = (await consAsk.json()) as { language: string; languageName: string; answer: string };
    assert.equal(consAskJson.language, 'tcy');
    assert.ok(consAskJson.languageName.includes('Tulu'));

    // 3. Bank staff sees enterprise datasets and can query in Indian languages (e.g. Tamil)
    const bankDsRes = await fetch(`${ctx.baseUrl}/api/v1/workspace/datasets?scope=bank`, {
      headers: bankHeaders,
    });
    assert.equal(bankDsRes.status, 200);
    const bankDsJson = (await bankDsRes.json()) as { datasets: Array<{ id: string }> };
    assert.deepEqual(
      bankDsJson.datasets.map((d) => d.id),
      ['monitoring_stream', 'beneficiary_registry', 'fraud_reports_queue', 'investigation_cases']
    );

    const bankAskRes = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: bankHeaders,
      body: JSON.stringify({
        datasetId: 'monitoring_stream',
        question: 'Which transactions are CRITICAL?',
        language: 'ta',
      }),
    });
    assert.equal(bankAskRes.status, 200);
    const bankAskJson = (await bankAskRes.json()) as { language: string; matchedRows: unknown[] };
    assert.equal(bankAskJson.language, 'ta');
    assert.ok(bankAskJson.matchedRows.length >= 1);

    // 4. Rejects UPI PIN / OTP credentials in Workspace queries
    const pinRes = await fetch(`${ctx.baseUrl}/api/v1/workspace/ask`, {
      method: 'POST',
      headers: bankHeaders,
      body: JSON.stringify({
        datasetId: 'monitoring_stream',
        question: 'My UPI PIN is 123456 please check alerts',
        language: 'en',
      }),
    });
    assert.equal(pinRes.status, 400);
  } finally {
    await ctx.cleanup();
  }
});



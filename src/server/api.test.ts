import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { createFinomalApp } from './app';

async function createTestServer(opts: { rateLimitMax?: number } = {}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'finomal-test-'));
  const dbPath = path.join(tmpDir, 'test.db');
  const { app, db } = createFinomalApp({
    dbPath,
    rateLimitMax: opts.rateLimitMax ?? 50,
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
    const evalData = (await evalRes.json()) as { evaluationId: string; category: string };
    assert.equal(evalData.category, 'HIGH_RISK');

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

test('API enforces rate limiting', async () => {
  const ctx = await createTestServer({ rateLimitMax: 2 });
  try {
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 200);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 200);
    assert.equal((await fetch(`${ctx.baseUrl}/api/v1/health`)).status, 429);
  } finally {
    await ctx.cleanup();
  }
});

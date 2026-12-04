import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FraudRiskEngine,
  SyntheticDemoIntelligenceProvider,
  type FraudIntelligenceProvider,
} from './riskEngine';

const engine = new FraudRiskEngine(new SyntheticDemoIntelligenceProvider());

test('evaluates normal synthetic demo recipient as LOW_RISK_INDICATORS with safety disclaimer', async () => {
  const res = await engine.evaluate({
    requestId: 'req-normal-1',
    upiId: 'annapoorna.tiffin@okaxis',
    displayName: 'Annapoorna Tiffin Centre',
    amount: 120,
    currency: 'INR',
    source: 'qr_demo',
  });
  assert.equal(res.category, 'LOW_RISK_INDICATORS');
  assert.equal(res.isSyntheticDemo, true);
  assert.ok(res.safetyReminderEn.toLowerCase().includes('not guarantee'));
});

test('evaluates suspicious synthetic demo recipient as SUSPICIOUS', async () => {
  const res = await engine.evaluate({
    requestId: 'req-susp-1',
    upiId: 'quick.refund.help@ybl',
    displayName: 'Customer Refund Desk',
    amount: 1999,
    currency: 'INR',
    note: 'Refund verification',
    source: 'qr_demo',
  });
  assert.equal(res.category, 'SUSPICIOUS');
  assert.equal(res.recommendedAction, 'verify_first');
});

test('evaluates high-risk synthetic demo recipient as HIGH_RISK', async () => {
  const res = await engine.evaluate({
    requestId: 'req-high-1',
    upiId: 'kyc.verify.urgent99@paytm',
    displayName: 'Urgent KYC Update',
    amount: 4999,
    currency: 'INR',
    source: 'qr_demo',
  });
  assert.equal(res.category, 'HIGH_RISK');
  assert.equal(res.recommendedAction, 'cancel_recommended');
});

test('never forces LOW_RISK_INDICATORS for unknown recipient absent from dataset', async () => {
  const res = await engine.evaluate({
    requestId: 'req-unknown-1',
    upiId: 'ramesh.hardware2026@okhdfcbank',
    displayName: 'Ramesh Hardware',
    amount: 650,
    currency: 'INR',
    source: 'manual_upi',
  });
  assert.equal(res.category, 'UNKNOWN');
});

test('returns UNKNOWN when provider is unavailable and no lexical red flags exist', async () => {
  const failingProvider: FraudIntelligenceProvider = {
    providerName: 'Unavailable Provider',
    isSyntheticDemo: true,
    async lookupRecipient() {
      throw new Error('Upstream timeout');
    },
  };
  const res = await new FraudRiskEngine(failingProvider).evaluate({
    requestId: 'req-fail-1',
    upiId: 'freshvendor@oksbi',
    amount: 200,
    source: 'manual_upi',
  });
  assert.equal(res.category, 'UNKNOWN');
});

test('blocks sensitive credential leakage in note or displayName', async () => {
  await assert.rejects(
    () =>
      engine.evaluate({
        requestId: 'req-pin-1',
        upiId: 'freshvendor@oksbi',
        note: 'my upi pin 4567',
        source: 'manual_upi',
      }),
    /Sensitive credentials/i
  );
});

test('produces deterministic 0-100 riskScore equal to sum of 4 breakdown pillars', async () => {
  const input = {
    requestId: 'req-det-1',
    upiId: 'kyc.verify.urgent99@paytm',
    displayName: 'Urgent KYC Update',
    amount: 4999,
    currency: 'INR',
    source: 'simulation' as const,
    senderAccountRef: 'acct-victim-demo',
  };
  const run1 = await engine.evaluate(input);
  const run2 = await engine.evaluate({ ...input, requestId: 'req-det-2' });

  assert.equal(run1.riskScore, run2.riskScore);
  assert.equal(run1.riskTier, run2.riskTier);
  assert.ok(run1.riskScore >= 65 && run1.riskScore <= 100);
  assert.ok(run1.riskTier === 'HIGH' || run1.riskTier === 'CRITICAL');
  const summed =
    run1.scoreBreakdown.ruleScore +
    run1.scoreBreakdown.beneficiaryScore +
    run1.scoreBreakdown.behaviouralScore +
    run1.scoreBreakdown.networkScore;
  assert.equal(run1.scoreBreakdown.totalScore, Math.min(100, summed));
  assert.equal(run1.riskScore, run1.scoreBreakdown.totalScore);
  assert.ok(run1.recommendationsEn.length >= 2);
});


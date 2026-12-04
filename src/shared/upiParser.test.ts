import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUpiDeepLink,
  detectSensitiveCredentialInput,
  parseUpiUri,
  validateUpiId,
} from './upiParser';

test('parses a valid UPI QR code with all standard fields', () => {
  const uri =
    'upi://pay?pa=annapoorna.tiffin@okaxis&pn=Annapoorna%20Tiffin%20Centre&am=120.50&cu=INR&tn=Breakfast&mc=5814&tr=TXN202612';
  const result = parseUpiUri(uri);
  assert.equal(result.success, true);
  assert.ok(result.payload);
  assert.equal(result.payload.upiId, 'annapoorna.tiffin@okaxis');
  assert.equal(result.payload.displayName, 'Annapoorna Tiffin Centre');
  assert.equal(result.payload.amount, 120.5);
  assert.equal(result.payload.currency, 'INR');
  assert.equal(result.payload.note, 'Breakfast');
  assert.equal(result.payload.merchantCode, '5814');
  assert.equal(result.payload.transactionRef, 'TXN202612');
});

test('rejects non-UPI phishing URL QR codes', () => {
  const result = parseUpiUri('https://claim-upi-refund.example.com/login');
  assert.equal(result.success, false);
  assert.equal(result.errorCode, 'NOT_UPI_QR');
});

test('rejects UPI QR missing receiver pa parameter', () => {
  const result = parseUpiUri('upi://pay?pn=Unknown%20Vendor&am=500&cu=INR');
  assert.equal(result.success, false);
  assert.equal(result.errorCode, 'MISSING_UPI_ID');
});

test('rejects invalid payment amount parameters', () => {
  assert.equal(parseUpiUri('upi://pay?pa=shop@okicici&am=-250&cu=INR').errorCode, 'INVALID_AMOUNT');
  assert.equal(parseUpiUri('upi://pay?pa=shop@okicici&am=0&cu=INR').errorCode, 'INVALID_AMOUNT');
  assert.equal(parseUpiUri('upi://pay?pa=shop@okicici&am=abc&cu=INR').errorCode, 'INVALID_AMOUNT');
});

test('flags high-value amount above ₹1,00,000 as a warning', () => {
  const result = parseUpiUri('upi://pay?pa=shop@okicici&am=150000&cu=INR');
  assert.equal(result.success, true);
  assert.ok(result.payload?.warnings.some((w) => w.includes('1,00,000')));
});

test('validates UPI IDs strictly and blocks sensitive credentials', () => {
  assert.equal(validateUpiId('Murugan.Tea@OKAxis').valid, true);
  assert.equal(validateUpiId('Murugan.Tea@OKAxis').normalized, 'murugan.tea@okaxis');
  assert.equal(validateUpiId('bad..id@okaxis').valid, false);
  assert.equal(validateUpiId('not-a-vpa').valid, false);
  assert.equal(detectSensitiveCredentialInput('458912'), true);
  assert.equal(detectSensitiveCredentialInput('my upi pin is 1234'), true);
  assert.equal(validateUpiId('123456').errorCode, 'SENSITIVE_CREDENTIAL_DETECTED');
});

test('builds safe upi://pay deep link only for valid UPI ID', () => {
  const link = buildUpiDeepLink({
    upiId: 'kaveri.grocery@oksbi',
    displayName: 'Kaveri Grocery',
    amount: 340,
    note: 'Groceries',
  });
  assert.ok(link.startsWith('upi://pay?'));
  assert.ok(link.includes('pa=kaveri.grocery%40oksbi'));
  assert.ok(link.includes('am=340.00'));
});

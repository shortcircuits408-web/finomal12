import type { ParsedUpiPayload } from './types';

export interface UpiValidationResult {
  valid: boolean;
  normalized: string;
  errorCode?:
    | 'EMPTY_UPI_ID'
    | 'INVALID_FORMAT'
    | 'SENSITIVE_CREDENTIAL_DETECTED'
    | 'INVALID_HANDLE';
  errorMessage?: string;
}

export interface QrParseResult {
  success: boolean;
  payload?: ParsedUpiPayload;
  errorCode?:
    | 'EMPTY_QR'
    | 'NOT_UPI_QR'
    | 'MISSING_UPI_ID'
    | 'INVALID_UPI_ID'
    | 'INVALID_AMOUNT'
    | 'INVALID_CURRENCY'
    | 'SENSITIVE_CREDENTIAL_DETECTED';
  errorMessage?: string;
}

const UPI_VPA_REGEX = /^[a-z0-9._-]{2,64}@[a-z0-9]{2,32}$/i;

const KNOWN_DEMO_OR_PSP_HANDLES = new Set([
  'okaxis', 'okhdfcbank', 'okicici', 'oksbi', 'ybl', 'ibl', 'axl',
  'paytm', 'ptyes', 'ptaxis', 'pthdfc', 'ptsbi', 'upi', 'sbi',
  'icici', 'hdfcbank', 'axisbank', 'kotak', 'indus', 'barodampay',
  'cnrb', 'federal', 'fbl', 'aubank', 'airtel', 'jio', 'apl',
  'rapl', 'slice', 'fam', 'jupiteraxis', 'finomal', 'finomaldemo',
]);

export function detectSensitiveCredentialInput(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  if (/(upi\s*pin|mpin|atm\s*pin|\botp\b|\bcvv\b|\bcvc\b|password)/i.test(trimmed)) {
    return true;
  }
  if (/^\d{4,6}$/.test(trimmed)) {
    return true;
  }
  const digitsOnly = trimmed.replace(/[\s-]/g, '');
  if (/^\d{13,19}$/.test(digitsOnly)) {
    return true;
  }
  return false;
}

export function validateUpiId(rawUpiId: string): UpiValidationResult {
  const trimmed = rawUpiId.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      errorCode: 'EMPTY_UPI_ID',
      errorMessage: 'Please enter a UPI ID (for example, shopname@okaxis).',
    };
  }

  if (detectSensitiveCredentialInput(trimmed)) {
    return {
      valid: false,
      normalized: '',
      errorCode: 'SENSITIVE_CREDENTIAL_DETECTED',
      errorMessage:
        'Never enter a UPI PIN, OTP, card number, or password. FINOMAL Shield only accepts a receiver UPI ID.',
    };
  }

  const normalized = trimmed.toLowerCase();

  if (normalized.includes('..') || normalized.startsWith('.') || normalized.includes('.@')) {
    return {
      valid: false,
      normalized,
      errorCode: 'INVALID_FORMAT',
      errorMessage: 'Invalid UPI ID format. Check for repeated or misplaced dots.',
    };
  }

  if (!UPI_VPA_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      errorCode: 'INVALID_FORMAT',
      errorMessage: 'Enter a valid UPI ID in the format name@bankhandle.',
    };
  }

  const [, handle] = normalized.split('@');
  if (!handle || handle.length < 2 || /^\d+$/.test(handle)) {
    return {
      valid: false,
      normalized,
      errorCode: 'INVALID_HANDLE',
      errorMessage: 'The bank/app handle after @ is not valid.',
    };
  }

  return { valid: true, normalized };
}

export function isRecognizedPspHandle(upiId: string): boolean {
  const parts = upiId.toLowerCase().split('@');
  if (parts.length !== 2) return false;
  return KNOWN_DEMO_OR_PSP_HANDLES.has(parts[1]);
}

export function parseUpiUri(rawInput: string): QrParseResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { success: false, errorCode: 'EMPTY_QR', errorMessage: 'QR code content is empty.' };
  }

  if (detectSensitiveCredentialInput(trimmed)) {
    return {
      success: false,
      errorCode: 'SENSITIVE_CREDENTIAL_DETECTED',
      errorMessage:
        'This input appears to contain a PIN, OTP, or card number. FINOMAL Shield does not process credentials.',
    };
  }

  if (!/^upi:\/\/pay(\?|$)/i.test(trimmed)) {
    return {
      success: false,
      errorCode: 'NOT_UPI_QR',
      errorMessage:
        'This QR code is not a standard UPI payment QR (expected upi://pay format). Be careful of phishing links.',
    };
  }

  const queryIndex = trimmed.indexOf('?');
  if (queryIndex === -1 || queryIndex === trimmed.length - 1) {
    return {
      success: false,
      errorCode: 'MISSING_UPI_ID',
      errorMessage: 'This UPI QR code does not contain a receiver UPI ID (pa parameter).',
    };
  }

  const params = new URLSearchParams(trimmed.slice(queryIndex + 1));
  const rawPa = params.get('pa')?.trim() ?? '';
  if (!rawPa) {
    return {
      success: false,
      errorCode: 'MISSING_UPI_ID',
      errorMessage: 'Missing receiver UPI ID (pa) inside this QR code.',
    };
  }

  const upiValidation = validateUpiId(rawPa);
  if (!upiValidation.valid) {
    return {
      success: false,
      errorCode: 'INVALID_UPI_ID',
      errorMessage: upiValidation.errorMessage ?? 'Receiver UPI ID inside QR code is invalid.',
    };
  }

  const warnings: string[] = [];
  const rawAm = params.get('am')?.trim() ?? '';
  let parsedAmount: number | null = null;
  if (rawAm !== '') {
    if (!/^\d+(\.\d{1,2})?$/.test(rawAm)) {
      return {
        success: false,
        errorCode: 'INVALID_AMOUNT',
        errorMessage: `Invalid payment amount "${rawAm}" in QR code.`,
      };
    }
    parsedAmount = Number(rawAm);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return {
        success: false,
        errorCode: 'INVALID_AMOUNT',
        errorMessage: 'QR payment amount must be greater than ₹0.',
      };
    }
    if (parsedAmount > 100000) {
      warnings.push(
        'Amount exceeds ₹1,00,000 standard UPI per-transaction limit. Verify carefully.'
      );
    }
  }

  const rawCu = (params.get('cu')?.trim() || 'INR').toUpperCase();
  if (!/^[A-Z]{3}$/.test(rawCu)) {
    return {
      success: false,
      errorCode: 'INVALID_CURRENCY',
      errorMessage: `Invalid currency code "${rawCu}" in QR code.`,
    };
  }
  if (rawCu !== 'INR') {
    warnings.push(`Unexpected currency "${rawCu}" (UPI domestic payments use INR).`);
  }

  const displayName = params.get('pn')?.trim() || null;
  const note = params.get('tn')?.trim() || null;
  const merchantCode = params.get('mc')?.trim() || null;
  const transactionRef = params.get('tr')?.trim() || params.get('tid')?.trim() || null;

  if (note && detectSensitiveCredentialInput(note)) {
    return {
      success: false,
      errorCode: 'SENSITIVE_CREDENTIAL_DETECTED',
      errorMessage: 'QR note contains sensitive credential patterns and was blocked for your safety.',
    };
  }

  return {
    success: true,
    payload: {
      rawUri: trimmed,
      upiId: upiValidation.normalized,
      displayName,
      amount: parsedAmount,
      currency: rawCu,
      note,
      merchantCode,
      transactionRef,
      isValid: true,
      warnings,
    },
  };
}

export function buildUpiDeepLink(input: {
  upiId: string;
  displayName?: string | null;
  amount?: number | null;
  note?: string | null;
  currency?: string;
}): string {
  const validation = validateUpiId(input.upiId);
  if (!validation.valid) {
    throw new Error(validation.errorMessage || 'Invalid UPI ID');
  }

  const params = new URLSearchParams();
  params.set('pa', validation.normalized);
  if (input.displayName && input.displayName.trim()) {
    params.set('pn', input.displayName.trim().slice(0, 80));
  }
  if (typeof input.amount === 'number' && Number.isFinite(input.amount) && input.amount > 0) {
    params.set('am', input.amount.toFixed(2));
  }
  params.set('cu', (input.currency || 'INR').toUpperCase());
  if (input.note && input.note.trim() && !detectSensitiveCredentialInput(input.note)) {
    params.set('tn', input.note.trim().slice(0, 80));
  }

  return `upi://pay?${params.toString()}`;
}

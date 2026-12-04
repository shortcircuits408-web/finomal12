import '../models/risk_models.dart';

class UpiParser {
  static final RegExp _vpaRegex = RegExp(r'^[a-z0-9._-]{2,64}@[a-z0-9]{2,32}$', caseSensitive: false);
  static final RegExp _credKeyword =
      RegExp(r'(upi\s*pin|mpin|atm\s*pin|\botp\b|\bcvv\b|\bcvc\b|password)', caseSensitive: false);
  static final RegExp _digits4To6 = RegExp(r'^\d{4,6}$');

  static bool containsSensitiveCredential(String input) {
    final trimmed = input.trim();
    if (trimmed.isEmpty) return false;
    if (_credKeyword.hasMatch(trimmed)) return true;
    if (_digits4To6.hasMatch(trimmed)) return true;
    final compact = trimmed.replaceAll(RegExp(r'[\s-]'), '');
    if (RegExp(r'^\d{13,19}$').hasMatch(compact)) return true;
    return false;
  }

  static String? validateUpiId(String raw) {
    final trimmed = raw.trim().toLowerCase();
    if (trimmed.isEmpty) return 'Please enter a UPI ID.';
    if (containsSensitiveCredential(trimmed)) {
      return 'Never enter a UPI PIN, OTP, or card number.';
    }
    if (trimmed.contains('..') || trimmed.startsWith('.') || trimmed.contains('.@')) {
      return 'Invalid UPI ID format.';
    }
    if (!_vpaRegex.hasMatch(trimmed)) {
      return 'Enter a valid UPI ID (e.g. shop@okaxis).';
    }
    return null;
  }

  static ParsedUpiPayload parseQr(String rawQr) {
    final trimmed = rawQr.trim();
    if (trimmed.isEmpty) {
      throw const FormatException('QR code is empty.');
    }
    if (containsSensitiveCredential(trimmed)) {
      throw const FormatException('Sensitive credentials detected and blocked.');
    }

    final uri = Uri.tryParse(trimmed);
    if (uri == null || uri.scheme.toLowerCase() != 'upi' || uri.host.toLowerCase() != 'pay') {
      throw const FormatException('Not a valid upi://pay payment QR code.');
    }

    final pa = (uri.queryParameters['pa'] ?? '').trim().toLowerCase();
    final err = validateUpiId(pa);
    if (err != null) {
      throw FormatException(err);
    }

    final warnings = <String>[];
    double? amount;
    final rawAm = (uri.queryParameters['am'] ?? '').trim();
    if (rawAm.isNotEmpty) {
      if (!RegExp(r'^\d+(\.\d{1,2})?$').hasMatch(rawAm)) {
        throw FormatException('Invalid amount "$rawAm" in QR code.');
      }
      amount = double.parse(rawAm);
      if (amount <= 0) {
        throw const FormatException('Payment amount must be greater than ₹0.');
      }
      if (amount > 100000) {
        warnings.add('Amount exceeds ₹1,00,000 standard UPI limit.');
      }
    }

    final currency = (uri.queryParameters['cu'] ?? 'INR').trim().toUpperCase();
    if (!RegExp(r'^[A-Z]{3}$').hasMatch(currency)) {
      throw FormatException('Invalid currency "$currency".');
    }
    if (currency != 'INR') {
      warnings.add('Unexpected currency $currency (UPI uses INR).');
    }

    return ParsedUpiPayload(
      upiId: pa,
      displayName: uri.queryParameters['pn']?.trim(),
      amount: amount,
      currency: currency,
      note: uri.queryParameters['tn']?.trim(),
      merchantCode: uri.queryParameters['mc']?.trim(),
      warnings: warnings,
    );
  }

  static Uri buildUpiDeepLink({
    required String upiId,
    String? displayName,
    double? amount,
    String currency = 'INR',
  }) {
    final params = <String, String>{
      'pa': upiId.trim().toLowerCase(),
      'cu': currency.toUpperCase(),
    };
    if (displayName != null && displayName.trim().isNotEmpty) {
      params['pn'] = displayName.trim();
    }
    if (amount != null && amount > 0) {
      params['am'] = amount.toStringAsFixed(2);
    }
    return Uri(scheme: 'upi', host: 'pay', queryParameters: params);
  }
}

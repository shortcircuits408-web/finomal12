import 'package:flutter_test/flutter_test.dart';
import 'package:finomal_shield/services/upi_parser.dart';

void main() {
  test('parses valid UPI QR code', () {
    final parsed = UpiParser.parseQr(
      'upi://pay?pa=annapoorna.tiffin@okaxis&pn=Annapoorna%20Tiffin&am=120.00&cu=INR',
    );
    expect(parsed.upiId, 'annapoorna.tiffin@okaxis');
    expect(parsed.amount, 120.0);
  });

  test('rejects invalid QR and missing pa', () {
    expect(() => UpiParser.parseQr('https://evil.example.com'), throwsFormatException);
    expect(() => UpiParser.parseQr('upi://pay?pn=Shop&am=100'), throwsFormatException);
    expect(() => UpiParser.parseQr('upi://pay?pa=shop@okaxis&am=-50'), throwsFormatException);
  });

  test('blocks PIN or OTP input', () {
    expect(UpiParser.containsSensitiveCredential('458912'), isTrue);
    expect(UpiParser.validateUpiId('123456'), isNotNull);
  });
}

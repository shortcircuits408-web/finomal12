import 'dart:async';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:uuid/uuid.dart';
import '../models/risk_models.dart';

class FinomalApiClient {
  final String baseUrl;
  final http.Client _client;
  final Uuid _uuid = const Uuid();

  FinomalApiClient({required this.baseUrl, http.Client? client})
      : _client = client ?? http.Client();

  Future<RiskEvaluationResult> evaluateRisk({
    required String upiId,
    String? displayName,
    double? amount,
    String currency = 'INR',
    String? note,
    String source = 'qr_camera',
  }) async {
    final requestId = 'req_${_uuid.v4()}';
    final uri = Uri.parse('$baseUrl/api/v1/risk/evaluate');

    final response = await _client
        .post(
          uri,
          headers: {'Content-Type': 'application/json'},
          body: jsonEncode({
            'requestId': requestId,
            'upiId': upiId,
            'displayName': displayName,
            'amount': amount,
            'currency': currency,
            'note': note,
            'source': source,
          }),
        )
        .timeout(const Duration(seconds: 12));

    final body = jsonDecode(response.body) as Map<String, dynamic>;
    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw Exception(body['message'] ?? body['detail'] ?? 'Risk evaluation failed');
    }

    return RiskEvaluationResult.fromJson(body);
  }

  Future<void> recordDecision(String evaluationId, String decision) async {
    final uri = Uri.parse('$baseUrl/api/v1/history/$evaluationId/decision');
    await _client
        .post(
          uri,
          headers: {'Content-Type': 'application/json'},
          body: jsonEncode({'decision': decision}),
        )
        .timeout(const Duration(seconds: 8));
  }
}

enum RiskCategory {
  lowRiskIndicators,
  suspicious,
  highRisk,
  unknown;

  static RiskCategory fromApi(String raw) {
    switch (raw) {
      case 'LOW_RISK_INDICATORS':
        return RiskCategory.lowRiskIndicators;
      case 'SUSPICIOUS':
        return RiskCategory.suspicious;
      case 'HIGH_RISK':
        return RiskCategory.highRisk;
      default:
        return RiskCategory.unknown;
    }
  }
}

class ParsedUpiPayload {
  final String upiId;
  final String? displayName;
  final double? amount;
  final String currency;
  final String? note;
  final String? merchantCode;
  final List<String> warnings;

  const ParsedUpiPayload({
    required this.upiId,
    this.displayName,
    this.amount,
    this.currency = 'INR',
    this.note,
    this.merchantCode,
    this.warnings = const [],
  });
}

class RiskReason {
  final String code;
  final String severity;
  final String titleEn;
  final String titleTa;
  final String detailEn;
  final String detailTa;

  const RiskReason({
    required this.code,
    required this.severity,
    required this.titleEn,
    required this.titleTa,
    required this.detailEn,
    required this.detailTa,
  });

  factory RiskReason.fromJson(Map<String, dynamic> json) => RiskReason(
        code: json['code'] as String? ?? 'UNKNOWN',
        severity: json['severity'] as String? ?? 'info',
        titleEn: json['titleEn'] as String? ?? '',
        titleTa: json['titleTa'] as String? ?? '',
        detailEn: json['detailEn'] as String? ?? '',
        detailTa: json['detailTa'] as String? ?? '',
      );
}

class RiskEvaluationResult {
  final String evaluationId;
  final String requestId;
  final String upiId;
  final String? displayName;
  final double? amount;
  final String currency;
  final RiskCategory category;
  final bool isSyntheticDemo;
  final String headlineEn;
  final String headlineTa;
  final String guidanceEn;
  final String guidanceTa;
  final String safetyReminderEn;
  final String safetyReminderTa;
  final List<RiskReason> reasons;
  final DateTime analyzedAt;

  const RiskEvaluationResult({
    required this.evaluationId,
    required this.requestId,
    required this.upiId,
    this.displayName,
    this.amount,
    required this.currency,
    required this.category,
    required this.isSyntheticDemo,
    required this.headlineEn,
    required this.headlineTa,
    required this.guidanceEn,
    required this.guidanceTa,
    required this.safetyReminderEn,
    required this.safetyReminderTa,
    required this.reasons,
    required this.analyzedAt,
  });

  factory RiskEvaluationResult.fromJson(Map<String, dynamic> json) {
    final reasonsRaw = (json['reasons'] as List<dynamic>? ?? []);
    return RiskEvaluationResult(
      evaluationId: json['evaluationId'] as String? ?? '',
      requestId: json['requestId'] as String? ?? '',
      upiId: json['upiId'] as String? ?? '',
      displayName: json['displayName'] as String?,
      amount: (json['amount'] as num?)?.toDouble(),
      currency: json['currency'] as String? ?? 'INR',
      category: RiskCategory.fromApi(json['category'] as String? ?? 'UNKNOWN'),
      isSyntheticDemo: json['isSyntheticDemo'] as bool? ?? true,
      headlineEn: json['headlineEn'] as String? ?? '',
      headlineTa: json['headlineTa'] as String? ?? '',
      guidanceEn: json['guidanceEn'] as String? ?? '',
      guidanceTa: json['guidanceTa'] as String? ?? '',
      safetyReminderEn: json['safetyReminderEn'] as String? ?? '',
      safetyReminderTa: json['safetyReminderTa'] as String? ?? '',
      reasons: reasonsRaw
          .map((e) => RiskReason.fromJson(e as Map<String, dynamic>))
          .toList(),
      analyzedAt: DateTime.tryParse(json['analyzedAt'] as String? ?? '') ?? DateTime.now(),
    );
  }
}

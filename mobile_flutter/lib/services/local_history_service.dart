import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/risk_models.dart';

class LocalHistoryItem {
  final String evaluationId;
  final String upiId;
  final String? displayName;
  final double? amount;
  final RiskCategory category;
  final String decision;
  final DateTime analyzedAt;

  const LocalHistoryItem({
    required this.evaluationId,
    required this.upiId,
    this.displayName,
    this.amount,
    required this.category,
    required this.decision,
    required this.analyzedAt,
  });

  Map<String, dynamic> toJson() => {
        'evaluationId': evaluationId,
        'upiId': upiId,
        'displayName': displayName,
        'amount': amount,
        'category': category.name,
        'decision': decision,
        'analyzedAt': analyzedAt.toIso8601String(),
      };

  factory LocalHistoryItem.fromJson(Map<String, dynamic> json) => LocalHistoryItem(
        evaluationId: json['evaluationId'] as String? ?? '',
        upiId: json['upiId'] as String? ?? '',
        displayName: json['displayName'] as String?,
        amount: (json['amount'] as num?)?.toDouble(),
        category: RiskCategory.values.firstWhere(
          (c) => c.name == json['category'],
          orElse: () => RiskCategory.unknown,
        ),
        decision: json['decision'] as String? ?? 'pending',
        analyzedAt:
            DateTime.tryParse(json['analyzedAt'] as String? ?? '') ?? DateTime.now(),
      );
}

class LocalHistoryService {
  static const _key = 'finomal_local_history_v1';

  Future<List<LocalHistoryItem>> loadHistory() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getStringList(_key) ?? [];
    return raw
        .map((e) => LocalHistoryItem.fromJson(jsonDecode(e) as Map<String, dynamic>))
        .toList();
  }

  Future<void> saveItem(LocalHistoryItem item) async {
    final prefs = await SharedPreferences.getInstance();
    final current = await loadHistory();
    final updated = [item, ...current.where((e) => e.evaluationId != item.evaluationId)]
        .take(30)
        .toList();
    await prefs.setStringList(
      _key,
      updated.map((e) => jsonEncode(e.toJson())).toList(),
    );
  }

  Future<void> clearHistory() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key);
  }
}

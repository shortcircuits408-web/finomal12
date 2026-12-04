import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../l10n/app_strings.dart';
import '../models/risk_models.dart';
import '../services/api_client.dart';
import '../services/upi_parser.dart';

class RiskResultScreen extends StatelessWidget {
  final RiskEvaluationResult result;
  final AppStrings strings;
  final FinomalApiClient apiClient;

  const RiskResultScreen({
    super.key,
    required this.result,
    required this.strings,
    required this.apiClient,
  });

  Color _accentColor(BuildContext context) {
    switch (result.category) {
      case RiskCategory.lowRiskIndicators:
        return Colors.green.shade700;
      case RiskCategory.suspicious:
        return Colors.amber.shade800;
      case RiskCategory.highRisk:
        return Colors.red.shade700;
      case RiskCategory.unknown:
        return Colors.blueGrey.shade700;
    }
  }

  IconData _verdictIcon() {
    switch (result.category) {
      case RiskCategory.lowRiskIndicators:
        return Icons.verified_user_outlined;
      case RiskCategory.suspicious:
        return Icons.warning_amber_rounded;
      case RiskCategory.highRisk:
        return Icons.gpp_bad_outlined;
      case RiskCategory.unknown:
        return Icons.help_outline;
    }
  }

  Future<void> _handleContinue(BuildContext context) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(strings.verifyReminderTitle),
        content: Text(strings.verifyReminderBody),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(false),
            child: Text(strings.cancelPayment),
          ),
          FilledButton(
            onPressed: () => Navigator.of(ctx).pop(true),
            child: Text(strings.continueToUpi),
          ),
        ],
      ),
    );

    if (confirmed != true) return;
    await apiClient.recordDecision(result.evaluationId, 'continued_to_upi');

    final deepLink = UpiParser.buildUpiDeepLink(
      upiId: result.upiId,
      displayName: result.displayName,
      amount: result.amount,
      currency: result.currency,
    );

    if (!await launchUrl(deepLink, mode: LaunchMode.externalApplication)) {
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('No UPI payment app found on this device.')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final headline = strings.isTamil ? result.headlineTa : result.headlineEn;
    final guidance = strings.isTamil ? result.guidanceTa : result.guidanceEn;
    final reminder = strings.isTamil ? result.safetyReminderTa : result.safetyReminderEn;

    return Scaffold(
      appBar: AppBar(title: const Text('Risk Assessment')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          if (result.isSyntheticDemo)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Text(
                strings.demoNotice,
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(_verdictIcon(), size: 36, color: _accentColor(context)),
                  const SizedBox(height: 12),
                  Text(headline, style: Theme.of(context).textTheme.titleLarge),
                  const SizedBox(height: 8),
                  Text(guidance),
                  const Divider(height: 24),
                  Text('UPI ID: ${result.upiId}'),
                  if (result.displayName != null) Text('Name: ${result.displayName}'),
                  if (result.amount != null)
                    Text('Amount: ₹${result.amount!.toStringAsFixed(2)}'),
                  const SizedBox(height: 12),
                  Text(reminder, style: const TextStyle(fontWeight: FontWeight.w600)),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          Text('Reasons', style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 8),
          ...result.reasons.map(
            (r) => ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.info_outline),
              title: Text(strings.isTamil ? r.titleTa : r.titleEn),
              subtitle: Text(strings.isTamil ? r.detailTa : r.detailEn),
            ),
          ),
          const SizedBox(height: 24),
          Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: () async {
                    await apiClient.recordDecision(result.evaluationId, 'cancelled');
                    if (context.mounted) Navigator.of(context).pop();
                  },
                  style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(50)),
                  child: Text(strings.cancelPayment),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: FilledButton(
                  onPressed: () => _handleContinue(context),
                  style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(50)),
                  child: Text(strings.continueToUpi),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

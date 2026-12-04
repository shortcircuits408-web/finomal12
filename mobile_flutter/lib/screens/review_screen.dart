import 'package:flutter/material.dart';
import '../l10n/app_strings.dart';
import '../models/risk_models.dart';
import '../services/upi_parser.dart';

class ReviewScreen extends StatefulWidget {
  final ParsedUpiPayload payload;
  final AppStrings strings;

  const ReviewScreen({super.key, required this.payload, required this.strings});

  @override
  State<ReviewScreen> createState() => _ReviewScreenState();
}

class _ReviewScreenState extends State<ReviewScreen> {
  late final TextEditingController _upiController;
  late final TextEditingController _nameController;
  late final TextEditingController _amountController;
  String? _validationError;

  @override
  void initState() {
    super.initState();
    _upiController = TextEditingController(text: widget.payload.upiId);
    _nameController = TextEditingController(text: widget.payload.displayName ?? '');
    _amountController = TextEditingController(
      text: widget.payload.amount != null ? widget.payload.amount!.toStringAsFixed(2) : '',
    );
  }

  @override
  void dispose() {
    _upiController.dispose();
    _nameController.dispose();
    _amountController.dispose();
    super.dispose();
  }

  void _submit() {
    final err = UpiParser.validateUpiId(_upiController.text);
    if (err != null) {
      setState(() => _validationError = err);
      return;
    }

    double? amount;
    final rawAmt = _amountController.text.trim();
    if (rawAmt.isNotEmpty) {
      amount = double.tryParse(rawAmt);
      if (amount == null || amount <= 0) {
        setState(() => _validationError = 'Enter a valid positive amount.');
        return;
      }
    }

    Navigator.of(context).pop(
      ParsedUpiPayload(
        upiId: _upiController.text.trim().toLowerCase(),
        displayName: _nameController.text.trim().isEmpty ? null : _nameController.text.trim(),
        amount: amount,
        currency: widget.payload.currency,
        note: widget.payload.note,
        merchantCode: widget.payload.merchantCode,
        warnings: widget.payload.warnings,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Review Extracted Details')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          if (_validationError != null)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Text(
                _validationError!,
                style: TextStyle(color: Theme.of(context).colorScheme.error),
              ),
            ),
          TextField(
            controller: _upiController,
            decoration: const InputDecoration(
              labelText: 'Receiver UPI ID',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 16),
          TextField(
            controller: _nameController,
            decoration: const InputDecoration(
              labelText: 'Receiver Display Name (Optional)',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 16),
          TextField(
            controller: _amountController,
            keyboardType: const TextInputType.numberWithOptions(decimal: true),
            decoration: const InputDecoration(
              labelText: 'Amount (INR)',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 16),
          Text(widget.strings.privacyNotice, style: Theme.of(context).textTheme.bodySmall),
          const SizedBox(height: 24),
          FilledButton(
            onPressed: _submit,
            style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(52)),
            child: const Text('Analyse Payment Risk'),
          ),
        ],
      ),
    );
  }
}

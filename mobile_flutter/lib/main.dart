import 'package:flutter/material.dart';
import 'l10n/app_strings.dart';
import 'models/risk_models.dart';
import 'screens/qr_scanner_screen.dart';
import 'screens/review_screen.dart';
import 'screens/risk_result_screen.dart';
import 'services/api_client.dart';
import 'services/local_history_service.dart';
import 'services/upi_parser.dart';

void main() {
  runApp(const FinomalShieldApp());
}

class FinomalShieldApp extends StatefulWidget {
  const FinomalShieldApp({super.key});

  @override
  State<FinomalShieldApp> createState() => _FinomalShieldAppState();
}

class _FinomalShieldAppState extends State<FinomalShieldApp> {
  String _lang = 'en';
  ThemeMode _themeMode = ThemeMode.light;

  static const String _apiBaseUrl = String.fromEnvironment(
    'FINOMAL_API_BASE_URL',
    defaultValue: 'https://api.finomal.example.com',
  );

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FINOMAL Shield',
      themeMode: _themeMode,
      theme: ThemeData(
        colorSchemeSeed: const Color(0xFF1D4ED8),
        useMaterial3: true,
        brightness: Brightness.light,
      ),
      darkTheme: ThemeData(
        colorSchemeSeed: const Color(0xFF3B82F6),
        useMaterial3: true,
        brightness: Brightness.dark,
      ),
      home: FinomalHomePage(
        strings: AppStrings(_lang),
        apiClient: FinomalApiClient(baseUrl: _apiBaseUrl),
        historyService: LocalHistoryService(),
        onToggleLang: () => setState(() => _lang = _lang == 'en' ? 'ta' : 'en'),
        onToggleTheme: () => setState(
          () => _themeMode =
              _themeMode == ThemeMode.light ? ThemeMode.dark : ThemeMode.light,
        ),
      ),
    );
  }
}

class FinomalHomePage extends StatefulWidget {
  final AppStrings strings;
  final FinomalApiClient apiClient;
  final LocalHistoryService historyService;
  final VoidCallback onToggleLang;
  final VoidCallback onToggleTheme;

  const FinomalHomePage({
    super.key,
    required this.strings,
    required this.apiClient,
    required this.historyService,
    required this.onToggleLang,
    required this.onToggleTheme,
  });

  @override
  State<FinomalHomePage> createState() => _FinomalHomePageState();
}

class _FinomalHomePageState extends State<FinomalHomePage> {
  final TextEditingController _upiCtrl = TextEditingController();
  List<LocalHistoryItem> _history = [];
  bool _loading = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadHistory();
  }

  Future<void> _loadHistory() async {
    final items = await widget.historyService.loadHistory();
    if (mounted) setState(() => _history = items);
  }

  Future<void> _scanAndCheck() async {
    final parsed = await Navigator.of(context).push<ParsedUpiPayload>(
      MaterialPageRoute(builder: (_) => const QrScannerScreen()),
    );
    if (parsed == null || !mounted) return;
    await _reviewAndEvaluate(parsed, 'qr_camera');
  }

  Future<void> _manualCheck() async {
    final err = UpiParser.validateUpiId(_upiCtrl.text);
    if (err != null) {
      setState(() => _error = err);
      return;
    }
    setState(() => _error = null);
    await _reviewAndEvaluate(
      ParsedUpiPayload(upiId: _upiCtrl.text.trim().toLowerCase()),
      'manual_upi',
    );
  }

  Future<void> _reviewAndEvaluate(ParsedUpiPayload initial, String source) async {
    final reviewed = await Navigator.of(context).push<ParsedUpiPayload>(
      MaterialPageRoute(
        builder: (_) => ReviewScreen(payload: initial, strings: widget.strings),
      ),
    );
    if (reviewed == null || !mounted) return;

    setState(() {
      _loading = true;
      _error = null;
    });

    try {
      final result = await widget.apiClient.evaluateRisk(
        upiId: reviewed.upiId,
        displayName: reviewed.displayName,
        amount: reviewed.amount,
        currency: reviewed.currency,
        note: reviewed.note,
        source: source,
      );

      await widget.historyService.saveItem(
        LocalHistoryItem(
          evaluationId: result.evaluationId,
          upiId: result.upiId,
          displayName: result.displayName,
          amount: result.amount,
          category: result.category,
          decision: 'pending',
          analyzedAt: result.analyzedAt,
        ),
      );
      await _loadHistory();

      if (!mounted) return;
      await Navigator.of(context).push(
        MaterialPageRoute(
          builder: (_) => RiskResultScreen(
            result: result,
            strings: widget.strings,
            apiClient: widget.apiClient,
          ),
        ),
      );
    } catch (e) {
      if (mounted) setState(() => _error = 'Unable to verify right now: $e');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.strings;
    return Scaffold(
      appBar: AppBar(
        title: Text(s.appTitle),
        actions: [
          IconButton(
            onPressed: widget.onToggleLang,
            tooltip: 'Switch English / Tamil',
            icon: const Icon(Icons.translate),
          ),
          IconButton(
            onPressed: widget.onToggleTheme,
            tooltip: 'Toggle Light / Dark theme',
            icon: const Icon(Icons.brightness_6_outlined),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          Text(s.demoNotice, style: Theme.of(context).textTheme.bodySmall),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: _loading ? null : _scanAndCheck,
            icon: const Icon(Icons.qr_code_scanner),
            label: Text(s.scanQrBtn),
            style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(56)),
          ),
          const SizedBox(height: 20),
          TextField(
            controller: _upiCtrl,
            decoration: const InputDecoration(
              labelText: 'Check UPI ID',
              hintText: 'shopname@okaxis',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 10),
          OutlinedButton(
            onPressed: _loading ? null : _manualCheck,
            style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
            child: Text(s.checkUpiBtn),
          ),
          if (_error != null)
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: Text(
                _error!,
                style: TextStyle(color: Theme.of(context).colorScheme.error),
              ),
            ),
          const SizedBox(height: 24),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(s.recentHistory, style: Theme.of(context).textTheme.titleMedium),
              if (_history.isNotEmpty)
                TextButton(
                  onPressed: () async {
                    await widget.historyService.clearHistory();
                    await _loadHistory();
                  },
                  child: Text(s.clearHistory),
                ),
            ],
          ),
          if (_history.isEmpty)
            const Padding(
              padding: EdgeInsets.symmetric(vertical: 16),
              child: Text('No risk checks yet.'),
            )
          else
            ..._history.map(
              (item) => ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(item.upiId),
                subtitle: Text('${item.category.name} · ${item.decision}'),
              ),
            ),
          const SizedBox(height: 16),
          Text(s.privacyNotice, style: Theme.of(context).textTheme.bodySmall),
        ],
      ),
    );
  }
}

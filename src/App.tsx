import { useCallback, useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ReviewDetailsCard } from './components/ReviewDetailsCard';
import { RiskResultView } from './components/RiskResultView';
import { SafetyEducationView } from './components/SafetyEducationView';
import { ScannerModal } from './components/ScannerModal';
import { SettingsView } from './components/SettingsView';
import { TopNav, type ActiveTab } from './components/TopNav';
import { TRANSLATIONS } from './i18n/translations';
import type {
  CheckSource,
  DemoQrTestCase,
  HistoryRecord,
  Language,
  ParsedUpiPayload,
  RiskEvaluationRequest,
  RiskEvaluationResult,
  ThemeMode,
  UserDecision,
} from './shared/types';

type WorkflowStage = 'tab' | 'review' | 'result';

function createRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `req_${crypto.randomUUID()}`;
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('finomal_language');
    return saved === 'ta' ? 'ta' : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('finomal_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [stage, setStage] = useState<WorkflowStage>('tab');
  const [scannerOpen, setScannerOpen] = useState(false);

  const [demoCases, setDemoCases] = useState<DemoQrTestCase[]>([]);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const [reviewPayload, setReviewPayload] = useState<ParsedUpiPayload | null>(null);
  const [reviewSource, setReviewSource] = useState<CheckSource>('manual_upi');
  const [lastEvalRequest, setLastEvalRequest] = useState<RiskEvaluationRequest | null>(null);
  const [evalResult, setEvalResult] = useState<RiskEvaluationResult | null>(null);
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('finomal_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('finomal_language', language);
    document.documentElement.lang = language === 'ta' ? 'ta' : 'en';
  }, [language]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch('/api/v1/history?limit=30');
      if (!res.ok) return;
      const data = (await res.json()) as { records?: HistoryRecord[] };
      if (Array.isArray(data.records)) {
        setHistory(data.records);
      }
    } catch {
      // Keep existing local state on transient network failure
    }
  }, []);

  const fetchDemoCases = useCallback(async () => {
    try {
      const res = await fetch('/api/v1/demo-cases');
      if (!res.ok) return;
      const data = (await res.json()) as { cases?: DemoQrTestCase[] };
      if (Array.isArray(data.cases)) {
        setDemoCases(data.cases);
      }
    } catch {
      // Ignore if offline
    }
  }, []);

  useEffect(() => {
    void fetchDemoCases();
    void fetchHistory();
  }, [fetchDemoCases, fetchHistory]);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setStage('tab');
  };

  const handleQrExtracted = (payload: ParsedUpiPayload, source: CheckSource) => {
    setScannerOpen(false);
    setReviewPayload(payload);
    setReviewSource(source);
    setStage('review');
  };

  const handleManualReview = (payload: ParsedUpiPayload) => {
    setReviewPayload(payload);
    setReviewSource('manual_upi');
    setStage('review');
  };

  const runEvaluation = async (reqPayload: RiskEvaluationRequest) => {
    setLastEvalRequest(reqPayload);
    setEvalLoading(true);
    setEvalError(null);
    setEvalResult(null);
    setStage('result');

    try {
      const res = await fetch('/api/v1/risk/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reqPayload),
      });

      const body = (await res.json()) as RiskEvaluationResult & { message?: string };
      if (!res.ok) {
        throw new Error(body.message || 'Unable to verify recipient risk right now.');
      }

      setEvalResult(body);
      await fetchHistory();
    } catch (err) {
      setEvalError(
        err instanceof Error
          ? err.message
          : 'Network error while contacting FINOMAL risk engine.'
      );
    } finally {
      setEvalLoading(false);
    }
  };

  const handleAnalyzeFromReview = (input: {
    upiId: string;
    displayName: string | null;
    amount: number | null;
    currency: string;
    note: string | null;
    merchantCode: string | null;
    source: CheckSource;
  }) => {
    void runEvaluation({
      requestId: createRequestId(),
      upiId: input.upiId,
      displayName: input.displayName,
      amount: input.amount,
      currency: input.currency,
      note: input.note,
      merchantCode: input.merchantCode,
      source: input.source,
    });
  };

  const handleRetryEvaluation = () => {
    if (!lastEvalRequest) return;
    void runEvaluation(lastEvalRequest);
  };

  const handleRecordDecision = async (evaluationId: string, decision: UserDecision) => {
    try {
      await fetch(`/api/v1/history/${evaluationId}/decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision }),
      });
      await fetchHistory();
    } catch {
      // Safe no-op if offline
    }
  };

  const handleClearHistory = async () => {
    try {
      await fetch('/api/v1/history', { method: 'DELETE' });
      setHistory([]);
    } catch {
      // Safe no-op
    }
  };

  const handleSelectHistoryItem = (record: HistoryRecord) => {
    void runEvaluation({
      requestId: createRequestId(),
      upiId: record.upiId,
      displayName: record.displayName,
      amount: record.amount,
      currency: record.currency,
      source: record.source,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 pb-20 md:pb-10">
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenScanner={() => setScannerOpen(true)}
        t={t}
      />

      {isOffline && (
        <div
          role="status"
          className="bg-amber-100 dark:bg-amber-950 border-b border-amber-300 dark:border-amber-800 px-4 py-2.5 text-center text-xs md:text-sm font-medium text-amber-900 dark:text-amber-100 flex items-center justify-center gap-2"
        >
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.offlineBanner}</span>
        </div>
      )}

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10">
        {stage === 'review' && reviewPayload && (
          <ReviewDetailsCard
            initialPayload={reviewPayload}
            source={reviewSource}
            onBack={() => setStage('tab')}
            onAnalyze={handleAnalyzeFromReview}
            t={t}
          />
        )}

        {stage === 'result' && (
          <RiskResultView
            result={evalResult}
            loading={evalLoading}
            error={evalError}
            isOffline={isOffline}
            language={language}
            onRetry={handleRetryEvaluation}
            onBack={() => setStage('tab')}
            onRecordDecision={handleRecordDecision}
            t={t}
          />
        )}

        {stage === 'tab' && activeTab === 'home' && (
          <HomeView
            onOpenScanner={() => setScannerOpen(true)}
            onManualReview={handleManualReview}
            onSelectHistoryItem={handleSelectHistoryItem}
            onViewAllHistory={() => setActiveTab('history')}
            onClearHistory={() => {
              void handleClearHistory();
            }}
            history={history}
            demoCases={demoCases}
            language={language}
            t={t}
          />
        )}

        {stage === 'tab' && activeTab === 'history' && (
          <HistoryView
            history={history}
            onClearHistory={() => {
              void handleClearHistory();
            }}
            onSelectHistoryItem={handleSelectHistoryItem}
            t={t}
          />
        )}

        {stage === 'tab' && activeTab === 'safety' && <SafetyEducationView t={t} />}

        {stage === 'tab' && activeTab === 'settings' && (
          <SettingsView
            language={language}
            onChangeLanguage={setLanguage}
            theme={theme}
            onChangeTheme={setTheme}
            onClearHistory={() => {
              void handleClearHistory();
            }}
            historyCount={history.length}
            t={t}
          />
        )}
      </main>

      <footer className="hidden md:flex max-w-6xl w-full mx-auto px-6 pt-4 pb-8 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 items-center justify-between">
        <span>FINOMAL Shield · UPI Fraud-Risk Detection Companion</span>
        <span>{t.syntheticTag}</span>
      </footer>

      <MobileBottomNav activeTab={activeTab} onSelectTab={handleSelectTab} t={t} />

      <ScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onQrExtracted={handleQrExtracted}
        demoCases={demoCases}
        language={language}
        t={t}
      />
    </div>
  );
}

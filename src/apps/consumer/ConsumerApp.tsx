import { useCallback, useEffect, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  ArrowLeft,
  Flag,
  History,
  LayoutDashboard,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  UserSearch,
} from 'lucide-react';
import { FeedsLanguageButton } from '../../components/FeedsLanguageButton';
import { FinomalWorkspaceView } from '../../components/FinomalWorkspaceView';
import { LanguagePickerModal } from '../../components/LanguagePickerModal';
import { ScannerModal } from '../../components/ScannerModal';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { TRANSLATIONS } from '../../i18n/translations';
import { apiRequest } from '../../lib/apiClient';
import {
  deleteConsumerTransactionsInFirestore,
  getOrCreateConsumerProfile,
  mirrorConsumerDecisionToFirestore,
  mirrorConsumerTransactionToFirestore,
  mirrorSharedMonitoringEventToFirestore,
  signOutUser,
  updateConsumerProfileDoc,
  type ConsumerProfileDoc,
} from '../../lib/firebase';
import type {
  CheckSource,
  DemoQrTestCase,
  FraudReportRecord,
  HistoryRecord,
  Language,
  ParsedUpiPayload,
  ThemeMode,
  UserDecision,
} from '../../shared/types';
import { parseUpiUri } from '../../shared/upiParser';
import { BeneficiaryRiskView } from './BeneficiaryRiskView';
import { ConsumerAuthScreen } from './ConsumerAuthScreen';
import { ConsumerDashboardView } from './ConsumerDashboardView';
import { ConsumerHistoryView } from './ConsumerHistoryView';
import { ConsumerProfileView } from './ConsumerProfileView';
import { FraudReportingView } from './FraudReportingView';
import { TransactionSafetyCheckView } from './TransactionSafetyCheckView';
import type {
  ConsumerAnalyzeResponse,
  ConsumerDashboardResponse,
  ConsumerTab,
} from './types';

interface ConsumerAppProps {
  user: FirebaseUser | null;
  authLoading: boolean;
  language: Language;
  theme: ThemeMode;
  onChangeLanguage: (lang: Language) => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onBackToPortal: () => void;
}

function makeRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `req_${crypto.randomUUID()}`;
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function ConsumerApp({
  user,
  authLoading,
  language,
  theme,
  onChangeLanguage,
  onChangeTheme,
  onBackToPortal,
}: ConsumerAppProps) {
  const [activeTab, setActiveTab] = useState<ConsumerTab>('dashboard');
  const [profile, setProfile] = useState<ConsumerProfileDoc | null>(null);
  const [dashboard, setDashboard] = useState<ConsumerDashboardResponse | null>(null);
  const [reports, setReports] = useState<FraudReportRecord[]>([]);
  const [demoCases, setDemoCases] = useState<DemoQrTestCase[]>([]);

  const [scannerOpen, setScannerOpen] = useState(false);
  const [langPickerOpen, setLangPickerOpen] = useState(false);

  const [checkDraft, setCheckDraft] = useState<{
    payload: ParsedUpiPayload;
    source: CheckSource;
  } | null>(null);
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [checkResult, setCheckResult] = useState<ConsumerAnalyzeResponse | null>(null);

  const [reportPrefill, setReportPrefill] = useState<{
    upiId?: string;
    amount?: number | null;
  }>({});

  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;
  const eco = getEcosystemCopy(language);

  const refreshConsumerData = useCallback(async () => {
    if (!user) return;
    try {
      const [dashRes, repRes, demoRes] = await Promise.all([
        apiRequest<ConsumerDashboardResponse>('/api/v1/consumer/dashboard', { requireAuth: true }),
        apiRequest<{ reports: FraudReportRecord[] }>('/api/v1/consumer/reports', {
          requireAuth: true,
        }),
        apiRequest<{ cases: DemoQrTestCase[] }>('/api/v1/demo-cases'),
      ]);
      setDashboard(dashRes);
      setReports(repRes.reports);
      setDemoCases(demoRes.cases);
    } catch {
      // Keep previous data on transient error
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setDashboard(null);
      setReports([]);
      return;
    }
    void getOrCreateConsumerProfile(user, language)
      .then((prof) => setProfile(prof))
      .catch(() => {});
    void refreshConsumerData();
  }, [user, language, refreshConsumerData]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-sm text-slate-600 dark:text-slate-300">
        {eco.auth.verifyingConsumer}
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <ConsumerAuthScreen
          language={language}
          onOpenLanguagePicker={() => setLangPickerOpen(true)}
          onBackToPortal={onBackToPortal}
        />
        <LanguagePickerModal
          isOpen={langPickerOpen}
          language={language}
          onSelectLanguage={onChangeLanguage}
          onClose={() => setLangPickerOpen(false)}
          t={t}
          titleOverride={eco.consumerShell.pickerTitle}
        />
      </>
    );
  }

  const handleRunCheck = async (input: {
    upiId: string;
    displayName: string | null;
    amount: number | null;
    currency: string;
    note: string | null;
    source: CheckSource;
    consentShareWithBank: boolean;
  }) => {
    setCheckLoading(true);
    setCheckError(null);
    const reqId = makeRequestId();
    try {
      const res = await apiRequest<ConsumerAnalyzeResponse>('/api/v1/consumer/analyze', {
        method: 'POST',
        requireAuth: true,
        body: {
          requestId: reqId,
          ...input,
        },
      });
      setCheckResult(res);

      // Sync to Firestore private consumerTransactions collection
      void mirrorConsumerTransactionToFirestore({
        txId: res.evaluationId,
        ownerUid: user.uid,
        requestId: res.requestId,
        upiId: res.upiId,
        displayName: res.displayName,
        amount: res.amount,
        currency: res.currency,
        note: input.note,
        source: input.source,
        riskScore: res.riskScore,
        riskTier: res.riskTier,
        category: res.category,
        decision: 'pending',
        sharedWithBank: res.sharedWithBank,
        headline: res.headlineEn,
        reasonsSummary: res.reasons.map((r) => r.titleEn).join('; '),
      }).catch(() => {});

      if (res.sharedWithBank && res.sharedEventId) {
        void mirrorSharedMonitoringEventToFirestore({
          eventId: res.sharedEventId,
          sourceUid: user.uid,
          channel: 'consumer_consented',
          consentGranted: true,
          senderAccountRef: `csm_${user.uid.slice(0, 6)}`,
          beneficiaryUpiId: res.upiId,
          amount: res.amount ?? 1,
          currency: res.currency,
          riskScore: res.riskScore,
          riskTier: res.riskTier,
          category: res.category,
          ruleScore: res.scoreBreakdown.ruleScore,
          beneficiaryScore: res.scoreBreakdown.beneficiaryScore,
          behaviouralScore: res.scoreBreakdown.behaviouralScore,
          networkScore: res.scoreBreakdown.networkScore,
          topReason: res.reasons[0]?.titleEn ?? res.headlineEn,
          reasons: res.reasons,
          triageStatus: 'new',
          analyzedAt: res.analyzedAt,
        }).catch(() => {});
      }

      await refreshConsumerData();
    } catch (err) {
      setCheckError(err instanceof Error ? err.message : 'Unable to analyse transaction.');
    } finally {
      setCheckLoading(false);
    }
  };

  const handleRecordDecision = async (evaluationId: string, decision: UserDecision) => {
    try {
      await apiRequest(`/api/v1/history/${evaluationId}/decision`, {
        method: 'POST',
        body: { decision },
      });
      void mirrorConsumerDecisionToFirestore(evaluationId, decision).catch(() => {});
      await refreshConsumerData();
    } catch {
      // Non-blocking
    }
  };

  const handleClearHistory = async () => {
    try {
      await apiRequest('/api/v1/history', { method: 'DELETE' });
      void deleteConsumerTransactionsInFirestore(user.uid).catch(() => {});
      await refreshConsumerData();
    } catch {
      // Non-blocking
    }
  };

  const handleQuickSimulate = (demo: DemoQrTestCase) => {
    const parsed = parseUpiUri(demo.qrPayload);
    const payload: ParsedUpiPayload = parsed.payload ?? {
      rawUri: demo.qrPayload,
      upiId: demo.upiId,
      displayName: demo.displayName,
      amount: demo.amount,
      currency: 'INR',
      note: null,
      merchantCode: null,
      transactionRef: null,
      isValid: true,
      warnings: [],
    };
    setCheckDraft({
      payload,
      source: 'simulation',
    });
    setActiveTab('check');
    void handleRunCheck({
      upiId: payload.upiId,
      displayName: payload.displayName,
      amount: payload.amount,
      currency: payload.currency,
      note: payload.note,
      source: 'simulation',
      consentShareWithBank: profile?.consentShareFlaggedTx ?? false,
    });
  };

  const handleInspectHistoryRecord = (record: HistoryRecord) => {
    setCheckDraft({
      payload: {
        rawUri: '',
        upiId: record.upiId,
        displayName: record.displayName,
        amount: record.amount,
        currency: record.currency,
        note: null,
        merchantCode: null,
        transactionRef: null,
        isValid: true,
        warnings: [],
      },
      source: record.source,
    });
    setActiveTab('check');
    void handleRunCheck({
      upiId: record.upiId,
      displayName: record.displayName,
      amount: record.amount,
      currency: record.currency,
      note: null,
      source: record.source,
      consentShareWithBank: false,
    });
  };

  const navItems: Array<{ id: ConsumerTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: eco.consumerTabs.dashboard, icon: LayoutDashboard },
    { id: 'check', label: eco.consumerTabs.check, icon: SearchCheck },
    { id: 'workspace', label: eco.consumerTabs.workspace, icon: Sparkles },
    { id: 'beneficiary', label: eco.consumerTabs.beneficiary, icon: UserSearch },
    { id: 'history', label: eco.consumerTabs.history, icon: History },
    { id: 'reports', label: eco.consumerTabs.reports, icon: Flag },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 md:pb-8">
      {/* Compact Sticky Consumer Header */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackToPortal}
              aria-label={eco.common.backToPortal}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="leading-tight truncate">
                <span className="text-sm font-bold text-slate-900 dark:text-white block truncate">
                  {eco.consumerShell.brandTitle}
                </span>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1" aria-label="Consumer navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <FeedsLanguageButton
              language={language}
              onClick={() => setLangPickerOpen(true)}
              prefixLabel={eco.feedsLanguagePrefix}
            />
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              aria-label={eco.consumerShell.profileAria}
              className={`min-h-[40px] px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'profile'
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <UserCircle2 className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline max-w-[100px] truncate">
                {profile?.displayName ?? user.displayName ?? eco.consumerShell.profileAria}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-5 sm:py-7">
        {activeTab === 'dashboard' && (
          <ConsumerDashboardView
            dashboard={dashboard}
            demoCases={demoCases}
            language={language}
            consentEnabled={profile?.consentShareFlaggedTx ?? false}
            onNavigate={setActiveTab}
            onOpenScanner={() => setScannerOpen(true)}
            onQuickSimulate={handleQuickSimulate}
          />
        )}

        {activeTab === 'workspace' && (
          <FinomalWorkspaceView
            scope="consumer"
            language={language}
            requireAuth={true}
            onOpenLanguagePicker={() => setLangPickerOpen(true)}
          />
        )}

        {activeTab === 'check' && (
          <TransactionSafetyCheckView
            initialDraft={checkDraft}
            defaultConsentShare={profile?.consentShareFlaggedTx ?? false}
            language={language}
            t={t}
            loading={checkLoading}
            error={checkError}
            result={checkResult}
            onOpenScanner={() => setScannerOpen(true)}
            onRunCheck={(payload) => void handleRunCheck(payload)}
            onRecordDecision={(id, decision) => void handleRecordDecision(id, decision)}
            onPrefillReport={(upi, amt) => {
              setReportPrefill({ upiId: upi, amount: amt });
              setActiveTab('reports');
            }}
            onClearResult={() => setCheckResult(null)}
          />
        )}

        {activeTab === 'beneficiary' && (
          <BeneficiaryRiskView
            language={language}
            onPrefillCheck={(upi) => {
              setCheckDraft({
                payload: {
                  rawUri: '',
                  upiId: upi,
                  displayName: null,
                  amount: null,
                  currency: 'INR',
                  note: null,
                  merchantCode: null,
                  transactionRef: null,
                  isValid: true,
                  warnings: [],
                },
                source: 'manual_upi',
              });
              setActiveTab('check');
            }}
          />
        )}

        {activeTab === 'history' && (
          <ConsumerHistoryView
            history={dashboard?.history ?? []}
            language={language}
            onInspectRecord={handleInspectHistoryRecord}
            onClearHistory={() => void handleClearHistory()}
          />
        )}

        {activeTab === 'reports' && (
          <FraudReportingView
            language={language}
            prefillUpiId={reportPrefill.upiId}
            prefillAmount={reportPrefill.amount}
            reports={reports}
            onReportSubmitted={() => void refreshConsumerData()}
          />
        )}

        {activeTab === 'profile' && (
          <ConsumerProfileView
            profile={profile}
            language={language}
            theme={theme}
            onChangeTheme={onChangeTheme}
            onOpenLanguagePicker={() => setLangPickerOpen(true)}
            onSaveProfile={async (updates) => {
              await updateConsumerProfileDoc(user.uid, updates);
              const refreshed = await getOrCreateConsumerProfile(user, language);
              setProfile(refreshed);
            }}
            onSignOut={() => void signOutUser()}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Consumer mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 grid grid-cols-6"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                active
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <ScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onQrExtracted={(payload, source) => {
          setScannerOpen(false);
          setCheckDraft({ payload, source });
          setActiveTab('check');
        }}
        demoCases={demoCases}
        language={language}
        t={t}
      />

      <LanguagePickerModal
        isOpen={langPickerOpen}
        language={language}
        onSelectLanguage={onChangeLanguage}
        onClose={() => setLangPickerOpen(false)}
        t={t}
        titleOverride={eco.consumerShell.pickerTitle}
      />
    </div>
  );
}

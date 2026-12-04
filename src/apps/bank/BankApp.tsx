import { useCallback, useEffect, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Building2,
  Cpu,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Network,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { FeedsLanguageButton } from '../../components/FeedsLanguageButton';
import { FinomalWorkspaceView } from '../../components/FinomalWorkspaceView';
import { LanguagePickerModal } from '../../components/LanguagePickerModal';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { TRANSLATIONS } from '../../i18n/translations';
import { apiRequest } from '../../lib/apiClient';
import { fetchOwnBankRoleFromFirestore, signOutUser } from '../../lib/firebase';
import type {
  AuditLogRecord,
  BankRole,
  BankUserRecord,
  BeneficiaryIntelRecord,
  FraudReportRecord,
  InvestigationCaseRecord,
  Language,
  MonitoringEventRecord,
  ThemeMode,
} from '../../shared/types';
import { AiFraudIntelligenceView } from './AiFraudIntelligenceView';
import { BankAuthScreen } from './BankAuthScreen';
import { BankDashboardView } from './BankDashboardView';
import { FraudNetworkAnalysisView } from './FraudNetworkAnalysisView';
import { InvestigationManagementView } from './InvestigationManagementView';
import {
  RiskIntelligenceReportsView,
  RoleManagementView,
} from './RiskReportsAndRolesView';
import { TransactionMonitoringView } from './TransactionMonitoringView';
import type {
  BankDashboardResponse,
  BankMeResponse,
  BankTab,
  IntelligenceReportResponse,
  NetworkGraphResponse,
  SimulationScenario,
} from './types';

interface BankAppProps {
  user: FirebaseUser | null;
  authLoading: boolean;
  language: Language;
  theme: ThemeMode;
  onChangeLanguage: (lang: Language) => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onBackToPortal: () => void;
}

export function BankApp({
  user,
  authLoading,
  language,
  theme,
  onChangeLanguage,
  onChangeTheme,
  onBackToPortal,
}: BankAppProps) {
  const [activeTab, setActiveTab] = useState<BankTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [langPickerOpen, setLangPickerOpen] = useState(false);

  const eco = getEcosystemCopy(language);
  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;

  const [roleLoading, setRoleLoading] = useState(false);
  const [bankRole, setBankRole] = useState<BankRole | null>(null);
  const [accessDeniedReason, setAccessDeniedReason] = useState<string | null>(null);

  const [dashboard, setDashboard] = useState<BankDashboardResponse | null>(null);
  const [scenarios, setScenarios] = useState<SimulationScenario[]>([]);
  const [events, setEvents] = useState<MonitoringEventRecord[]>([]);
  const [beneficiaries, setBeneficiaries] = useState<BeneficiaryIntelRecord[]>([]);
  const [graph, setGraph] = useState<NetworkGraphResponse | null>(null);
  const [cases, setCases] = useState<InvestigationCaseRecord[]>([]);
  const [reports, setReports] = useState<FraudReportRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [intelReport, setIntelReport] = useState<IntelligenceReportResponse | null>(null);
  const [bankUsers, setBankUsers] = useState<BankUserRecord[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);

  const verifyBankAccess = useCallback(async () => {
    if (!user) {
      setBankRole(null);
      setAccessDeniedReason(null);
      return;
    }
    setRoleLoading(true);
    setAccessDeniedReason(null);
    try {
      const [meRes, fsRole] = await Promise.all([
        apiRequest<BankMeResponse>('/api/v1/bank/me', { requireAuth: true }),
        fetchOwnBankRoleFromFirestore(user).catch(() => null),
      ]);
      const resolvedRole = meRes.role ?? fsRole;
      if (!resolvedRole) {
        setBankRole(null);
        setAccessDeniedReason(
          'Your account does not hold an active FINOMAL Bank Intelligence role.'
        );
      } else {
        setBankRole(resolvedRole);
      }
    } catch (err) {
      setBankRole(null);
      setAccessDeniedReason(
        err instanceof Error ? err.message : 'Unable to verify bank security role.'
      );
    } finally {
      setRoleLoading(false);
    }
  }, [user]);

  const refreshBankData = useCallback(async () => {
    if (!user || !bankRole) return;
    setDataError(null);
    const settled = await Promise.allSettled([
      apiRequest<BankDashboardResponse>('/api/v1/bank/dashboard', { requireAuth: true }),
      apiRequest<{ simulations?: SimulationScenario[] }>('/api/v1/demo-cases'),
      apiRequest<{ events: MonitoringEventRecord[] }>('/api/v1/bank/monitoring', {
        requireAuth: true,
      }),
      apiRequest<{ beneficiaries: BeneficiaryIntelRecord[] }>('/api/v1/bank/beneficiaries', {
        requireAuth: true,
      }),
      apiRequest<NetworkGraphResponse>('/api/v1/bank/network', { requireAuth: true }),
      apiRequest<{ cases: InvestigationCaseRecord[] }>('/api/v1/bank/investigations', {
        requireAuth: true,
      }),
      apiRequest<{ reports: FraudReportRecord[] }>('/api/v1/bank/reports-queue', {
        requireAuth: true,
      }),
      apiRequest<IntelligenceReportResponse>('/api/v1/bank/intelligence-reports', {
        requireAuth: true,
      }),
      apiRequest<{ users: BankUserRecord[] }>('/api/v1/bank/roles', { requireAuth: true }),
    ]);

    if (settled[0].status === 'fulfilled') setDashboard(settled[0].value);
    if (settled[1].status === 'fulfilled') setScenarios(settled[1].value.simulations ?? []);
    if (settled[2].status === 'fulfilled') setEvents(settled[2].value.events);
    if (settled[3].status === 'fulfilled') setBeneficiaries(settled[3].value.beneficiaries);
    if (settled[4].status === 'fulfilled') setGraph(settled[4].value);
    if (settled[5].status === 'fulfilled') setCases(settled[5].value.cases);
    if (settled[6].status === 'fulfilled') setReports(settled[6].value.reports);
    if (settled[7].status === 'fulfilled') setIntelReport(settled[7].value);
    if (settled[8].status === 'fulfilled') setBankUsers(settled[8].value.users);

    const firstRejected = settled.find((r): r is PromiseRejectedResult => r.status === 'rejected');
    if (firstRejected) {
      setDataError(
        firstRejected.reason instanceof Error
          ? firstRejected.reason.message
          : 'Some Bank Intelligence modules failed to load.'
      );
    }

    if (bankRole === 'admin' || bankRole === 'investigator') {
      try {
        const auditRes = await apiRequest<{ logs: AuditLogRecord[] }>('/api/v1/bank/audit-logs', {
          requireAuth: true,
        });
        setAuditLogs(auditRes.logs);
      } catch {
        // Keep existing audit logs on transient failure
      }
    }
  }, [user, bankRole]);

  useEffect(() => {
    void verifyBankAccess();
  }, [verifyBankAccess]);

  useEffect(() => {
    void refreshBankData();
  }, [refreshBankData]);

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-sm text-slate-300">
        {eco.auth.verifyingBank}
      </div>
    );
  }

  if (!user || !bankRole) {
    return (
      <>
        <BankAuthScreen
          user={user}
          language={language}
          accessDeniedReason={accessDeniedReason}
          onOpenLanguagePicker={() => setLangPickerOpen(true)}
          onBackToPortal={onBackToPortal}
        />
        <LanguagePickerModal
          isOpen={langPickerOpen}
          language={language}
          onSelectLanguage={onChangeLanguage}
          onClose={() => setLangPickerOpen(false)}
          t={t}
          titleOverride={eco.bankShell.pickerTitle}
        />
      </>
    );
  }

  const navItems: Array<{ id: BankTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: eco.bankTabs.dashboard, icon: LayoutDashboard },
    { id: 'workspace', label: eco.bankTabs.workspace, icon: Sparkles },
    { id: 'monitoring', label: eco.bankTabs.monitoring, icon: Activity },
    { id: 'intelligence', label: eco.bankTabs.intelligence, icon: Cpu },
    { id: 'network', label: eco.bankTabs.network, icon: Network },
    { id: 'investigations', label: eco.bankTabs.investigations, icon: FolderKanban },
    { id: 'reports', label: eco.bankTabs.reports, icon: BarChart3 },
    { id: 'roles', label: eco.bankTabs.roles, icon: Users },
  ];

  const activeLabel = navItems.find((n) => n.id === activeTab)?.label ?? 'Overview';

  return (
    <div className="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Enterprise 260px Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 z-50 h-screen w-[260px] shrink-0 bg-slate-900 text-slate-100 border-r border-slate-800 flex flex-col justify-between transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Building2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold tracking-wide text-white">FINOMAL</p>
                <p className="text-[11px] font-medium text-indigo-300">{eco.bankShell.brandSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation menu"
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1" aria-label="Bank Intelligence navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="px-2">
            <p className="text-xs font-semibold text-white truncate">{user.email}</p>
            <p className="text-[11px] uppercase tracking-wider font-bold text-indigo-400 mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{eco.common.roleLabel}: {bankRole}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToPortal}
            className="w-full min-h-[38px] px-3 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.common.ecosystemPortal}</span>
          </button>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="w-full min-h-[38px] px-3 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-950/60 flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.common.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span>{eco.bankShell.opsBreadcrumb}</span> /{' '}
              <span className="font-semibold text-slate-900 dark:text-white">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <FeedsLanguageButton
              language={language}
              onClick={() => setLangPickerOpen(true)}
              prefixLabel={eco.feedsLanguagePrefix}
            />
            <button
              type="button"
              onClick={() => void refreshBankData()}
              className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              {eco.bankShell.refreshFeed}
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle light or dark theme"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {dataError && (
            <div
              role="alert"
              className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-3"
            >
              <span>{dataError}</span>
              <button
                type="button"
                onClick={() => void refreshBankData()}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold shrink-0 cursor-pointer"
              >
                {eco.common.retry}
              </button>
            </div>
          )}
          {activeTab === 'dashboard' && (
            <BankDashboardView
              uid={user.uid}
              language={language}
              dashboard={dashboard}
              scenarios={scenarios}
              onNavigate={setActiveTab}
              onRefresh={() => void refreshBankData()}
            />
          )}

          {activeTab === 'workspace' && (
            <FinomalWorkspaceView
              scope="bank"
              language={language}
              requireAuth={true}
              onOpenLanguagePicker={() => setLangPickerOpen(true)}
            />
          )}

          {activeTab === 'monitoring' && (
            <TransactionMonitoringView
              role={bankRole}
              language={language}
              events={events}
              onRefresh={() => void refreshBankData()}
              onCaseCreated={() => setActiveTab('investigations')}
            />
          )}

          {activeTab === 'intelligence' && (
            <AiFraudIntelligenceView
              uid={user.uid}
              role={bankRole}
              language={language}
              beneficiaries={beneficiaries}
              events={events}
              onRefresh={() => void refreshBankData()}
            />
          )}

          {activeTab === 'network' && (
            <FraudNetworkAnalysisView language={language} graph={graph} />
          )}

          {activeTab === 'investigations' && (
            <InvestigationManagementView
              role={bankRole}
              language={language}
              cases={cases}
              reports={reports}
              auditLogs={auditLogs}
              onRefresh={() => void refreshBankData()}
            />
          )}

          {activeTab === 'reports' && (
            <RiskIntelligenceReportsView language={language} reportData={intelReport} />
          )}

          {activeTab === 'roles' && (
            <RoleManagementView
              role={bankRole}
              language={language}
              users={bankUsers}
              onRefresh={() => void refreshBankData()}
            />
          )}
        </main>
      </div>

      <LanguagePickerModal
        isOpen={langPickerOpen}
        language={language}
        onSelectLanguage={onChangeLanguage}
        onClose={() => setLangPickerOpen(false)}
        t={t}
        titleOverride={eco.bankShell.pickerTitle}
      />
    </div>
  );
}

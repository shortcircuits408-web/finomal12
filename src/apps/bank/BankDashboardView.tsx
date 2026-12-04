import { useState, type FormEvent } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowUpRight,
  Flag,
  FolderKanban,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import { mirrorSharedMonitoringEventToFirestore } from '../../lib/firebase';
import type { Language, MonitoringEventRecord, RiskEvaluationResult } from '../../shared/types';
import { validateUpiId } from '../../shared/upiParser';
import type { BankDashboardResponse, BankTab, SimulationScenario } from './types';

interface BankDashboardViewProps {
  uid: string;
  language: Language;
  dashboard: BankDashboardResponse | null;
  scenarios: SimulationScenario[];
  onNavigate: (tab: BankTab) => void;
  onRefresh: () => void;
}

export function BankDashboardView({
  uid,
  language,
  dashboard,
  scenarios,
  onNavigate,
  onRefresh,
}: BankDashboardViewProps) {
  const eco = getEcosystemCopy(language);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('');
  const [customUpi, setCustomUpi] = useState('mule.relay.01@ybl');
  const [customSender, setCustomSender] = useState('acct-retail-4402');
  const [customAmount, setCustomAmount] = useState('48000');
  const [customNote, setCustomNote] = useState('Urgent account unlock');
  const [simLoading, setSimLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [simResult, setSimResult] = useState<{
    result: RiskEvaluationResult;
    event: MonitoringEventRecord;
  } | null>(null);

  const rawAnalytics = dashboard?.analytics;
  const tierDistribution: Record<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL', number> = {
    LOW: rawAnalytics?.tierDistribution?.LOW ?? 0,
    MEDIUM: rawAnalytics?.tierDistribution?.MEDIUM ?? 0,
    HIGH: rawAnalytics?.tierDistribution?.HIGH ?? 0,
    CRITICAL: rawAnalytics?.tierDistribution?.CRITICAL ?? 0,
  };
  const analytics = {
    totalTransactionsAnalysed: rawAnalytics?.totalTransactionsAnalysed ?? 0,
    suspiciousTransactions: rawAnalytics?.suspiciousTransactions ?? 0,
    criticalTransactions: rawAnalytics?.criticalTransactions ?? 0,
    flaggedBeneficiaries: rawAnalytics?.flaggedBeneficiaries ?? 0,
    openInvestigations: rawAnalytics?.openInvestigations ?? 0,
    tierDistribution,
    dailyTrends: rawAnalytics?.dailyTrends ?? [],
  };

  const runSimulation = async (payload: {
    scenarioId?: string;
    senderAccountRef?: string;
    beneficiaryUpiId?: string;
    amount?: number;
    note?: string;
  }) => {
    setSimLoading(true);
    setSimError(null);
    try {
      const res = await apiRequest<{
        result: RiskEvaluationResult;
        event: MonitoringEventRecord;
      }>('/api/v1/bank/simulate', {
        method: 'POST',
        requireAuth: true,
        body: payload,
      });
      setSimResult(res);
      void mirrorSharedMonitoringEventToFirestore({
        ...res.event,
        sourceUid: uid,
      }).catch(() => {});
      onRefresh();
    } catch (err) {
      setSimError(err instanceof Error ? err.message : 'Simulation failed.');
    } finally {
      setSimLoading(false);
    }
  };

  const handleCustomSimSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateUpiId(customUpi);
    if (!check.valid) {
      setSimError(check.errorMessage ?? 'Enter a valid beneficiary UPI ID.');
      return;
    }
    const amt = Number(customAmount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setSimError('Enter a valid amount.');
      return;
    }
    void runSimulation({
      senderAccountRef: customSender.trim() || 'acct-sim-bank',
      beneficiaryUpiId: check.normalized,
      amount: amt,
      note: customNote.trim() || undefined,
    });
  };

  const totalTierCount = Math.max(
    1,
    analytics.tierDistribution.LOW +
      analytics.tierDistribution.MEDIUM +
      analytics.tierDistribution.HIGH +
      analytics.tierDistribution.CRITICAL
  );

  const maxTrendTotal = Math.max(
    1,
    ...analytics.dailyTrends.map((d) => d.total)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.bankDashboard.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.bankDashboard.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('investigations')}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <span>{eco.bankDashboard.pendingReportsBtn}: {dashboard?.pendingReportsCount ?? 0}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* 5 Enterprise KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4" aria-label="Enterprise KPIs">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">{eco.bankDashboard.kpiTotal}</span>
            <Activity className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {analytics.totalTransactionsAnalysed}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400">
            <span className="text-xs font-medium">{eco.bankDashboard.kpiSuspicious}</span>
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {analytics.suspiciousTransactions}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-rose-600 dark:text-rose-400">
            <span className="text-xs font-medium">{eco.bankDashboard.kpiCritical}</span>
            <AlertOctagon className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
            {analytics.criticalTransactions}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-orange-600 dark:text-orange-400">
            <span className="text-xs font-medium">{eco.bankDashboard.kpiFlagged}</span>
            <Flag className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {analytics.flaggedBeneficiaries}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400">
            <span className="text-xs font-medium">{eco.bankDashboard.kpiCases}</span>
            <FolderKanban className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
            {analytics.openInvestigations}
          </p>
        </div>
      </section>

      {/* Fraud Trends & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {eco.bankDashboard.trendTitle}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {eco.bankDashboard.trendSubtitle}
            </span>
          </div>

          {analytics.dailyTrends.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">
              {eco.bankDashboard.trendEmpty}
            </p>
          ) : (
            <div className="grid grid-cols-7 gap-2 items-end h-44 pt-4">
              {analytics.dailyTrends.slice(-7).map((day) => {
                const totalPct = Math.max(8, Math.round((day.total / maxTrendTotal) * 100));
                const suspPct =
                  day.total > 0
                    ? Math.round((day.suspicious / day.total) * 100)
                    : 0;
                return (
                  <div key={day.date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {day.total}
                    </span>
                    <div
                      className="w-full max-w-[36px] rounded-t-lg bg-slate-200 dark:bg-slate-800 relative overflow-hidden flex items-end"
                      style={{ height: `${totalPct}%` }}
                      title={`${day.date}: ${day.total} total, ${day.suspicious} suspicious`}
                    >
                      <div
                        className="w-full bg-indigo-600 dark:bg-indigo-500"
                        style={{ height: `${suspPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-full">
                      {day.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {eco.bankDashboard.distributionTitle}
          </h2>
          <div className="space-y-3">
            {(
              [
                { tier: 'CRITICAL', color: 'bg-rose-600', text: 'text-rose-600 dark:text-rose-400' },
                { tier: 'HIGH', color: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400' },
                { tier: 'MEDIUM', color: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
                { tier: 'LOW', color: 'bg-emerald-600', text: 'text-emerald-600 dark:text-emerald-400' },
              ] as const
            ).map((item) => {
              const count = analytics.tierDistribution[item.tier] ?? 0;
              const pct = Math.round((count / totalTierCount) * 100);
              return (
                <div key={item.tier} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-semibold ${item.text}`}>{eco.riskTiers[item.tier]}</span>
                    <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Interactive Bank Transaction Simulator */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {eco.bankDashboard.simulatorTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {eco.bankDashboard.simulatorDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('monitoring')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline self-start sm:self-auto cursor-pointer"
          >
            {eco.bankDashboard.openMonitoring}
          </button>
        </div>

        {/* Preset Scenario Buttons */}
        {scenarios.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {scenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                disabled={simLoading}
                onClick={() => {
                  setSelectedScenarioId(sc.id);
                  void runSimulation({ scenarioId: sc.id });
                }}
                className={`p-3 rounded-xl border text-start transition-colors cursor-pointer ${
                  selectedScenarioId === sc.id
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {sc.label}
                  </span>
                  <Play className="w-3.5 h-3.5 text-indigo-600 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-1">
                  {sc.beneficiaryUpiId} · ₹{sc.amount.toLocaleString('en-IN')}
                </p>
              </button>
            ))}
          </div>
        )}

        {/* Custom Simulator Form */}
        <form onSubmit={handleCustomSimSubmit} className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
          <input
            type="text"
            value={customSender}
            onChange={(e) => setCustomSender(e.target.value)}
            placeholder={eco.bankDashboard.senderRefPlaceholder}
            aria-label="Simulated Sender Account Reference"
            className="min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={customUpi}
            onChange={(e) => setCustomUpi(e.target.value)}
            placeholder={eco.bankDashboard.beneficiaryPlaceholder}
            aria-label="Simulated Beneficiary UPI ID"
            className="min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono text-slate-900 dark:text-white"
          />
          <input
            type="number"
            min="1"
            max="1000000"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder={eco.bankDashboard.amountPlaceholder}
            aria-label="Simulated Transaction Amount"
            className="min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono tabular-nums text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder={eco.bankDashboard.notePlaceholder}
            aria-label="Simulated Payment Note"
            className="min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            disabled={simLoading}
            className="min-h-[42px] px-4 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            {simLoading ? eco.bankDashboard.scoringBtn : eco.bankDashboard.injectSimBtn}
          </button>
        </form>

        {simError && (
          <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
            {simError}
          </p>
        )}

        {simResult && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {simResult.result.riskScore}/100 ({eco.riskTiers[simResult.result.riskTier]}) ·{' '}
                {localizeFeedMessage(simResult.event.topReason, language, simResult.result.riskTier)}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {simResult.event.beneficiaryUpiId} · {eco.bankMonitoring.pillarRule}{' '}
                {simResult.result.scoreBreakdown.ruleScore}, {eco.bankMonitoring.pillarBeneficiary}{' '}
                {simResult.result.scoreBreakdown.beneficiaryScore}, {eco.bankMonitoring.pillarBehavioural}{' '}
                {simResult.result.scoreBreakdown.behaviouralScore}, {eco.bankMonitoring.pillarNetwork}{' '}
                {simResult.result.scoreBreakdown.networkScore}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('monitoring')}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              {eco.bankDashboard.inspectMonitoringBtn}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

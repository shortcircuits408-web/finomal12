import { useState } from 'react';
import { FolderPlus, Search, ShieldAlert } from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import { syncInvestigationCaseToFirestore } from '../../lib/firebase';
import type {
  BankRole,
  InvestigationCaseRecord,
  Language,
  MonitoringEventRecord,
  MonitoringTriageStatus,
  RiskTier,
} from '../../shared/types';

interface TransactionMonitoringViewProps {
  role: BankRole;
  language: Language;
  events: MonitoringEventRecord[];
  onRefresh: () => void;
  onCaseCreated: () => void;
}

const TIERS: Array<'ALL' | RiskTier> = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export function TransactionMonitoringView({
  role,
  language,
  events,
  onRefresh,
  onCaseCreated,
}: TransactionMonitoringViewProps) {
  const eco = getEcosystemCopy(language);
  const [tierFilter, setTierFilter] = useState<'ALL' | RiskTier>('ALL');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MonitoringEventRecord | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const canModify = role === 'admin' || role === 'investigator';

  const filtered = events.filter((e) => {
    const matchesTier = tierFilter === 'ALL' || e.riskTier === tierFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.beneficiaryUpiId.toLowerCase().includes(q) ||
      e.senderAccountRef.toLowerCase().includes(q) ||
      e.topReason.toLowerCase().includes(q);
    return matchesTier && matchesSearch;
  });

  const handleTriageUpdate = async (eventId: string, triageStatus: MonitoringTriageStatus) => {
    setBusy(true);
    setActionMsg(null);
    try {
      await apiRequest(`/api/v1/bank/monitoring/${eventId}`, {
        method: 'PATCH',
        requireAuth: true,
        body: { triageStatus },
      });
      setActionMsg(`Updated event ${eventId} triage to ${triageStatus}.`);
      onRefresh();
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Unable to update triage status.');
    } finally {
      setBusy(false);
    }
  };

  const handleEscalateToCase = async (event: MonitoringEventRecord) => {
    setBusy(true);
    setActionMsg(null);
    try {
      const res = await apiRequest<{ caseRecord: InvestigationCaseRecord }>(
        '/api/v1/bank/investigations',
        {
          method: 'POST',
          requireAuth: true,
          body: {
            title: `Escalated Alert: ${event.beneficiaryUpiId}`,
            targetUpiId: event.beneficiaryUpiId,
            severity: event.riskTier === 'CRITICAL' ? 'CRITICAL' : event.riskTier === 'HIGH' ? 'HIGH' : 'MEDIUM',
            linkedEventId: event.eventId,
            findingsSummary: `Escalated from monitoring (${event.riskScore}/100): ${event.topReason}`,
          },
        }
      );
      void syncInvestigationCaseToFirestore(res.caseRecord).catch(() => {});
      if (canModify) {
        await apiRequest(`/api/v1/bank/monitoring/${event.eventId}`, {
          method: 'PATCH',
          requireAuth: true,
          body: { triageStatus: 'escalated' },
        }).catch(() => {});
      }
      setActionMsg(`Created Investigation Case ${res.caseRecord.caseId}.`);
      onRefresh();
      onCaseCreated();
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Unable to escalate event.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.bankDashboard.monitoringTitle}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.bankDashboard.monitoringDesc}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={eco.bankMonitoring.searchPlaceholder}
            aria-label="Search monitoring events"
            className="w-full min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 ps-10 pe-3.5 text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
          {TIERS.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold cursor-pointer ${
                tierFilter === tier
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {tier === 'ALL' ? eco.common.allFilter : eco.riskTiers[tier]}
            </button>
          ))}
        </div>
      </div>

      {actionMsg && (
        <div
          role="status"
          className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200"
        >
          {actionMsg}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Table */}
        <div className="xl:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">{eco.bankDashboard.colBeneficiary}</th>
                  <th className="py-3 px-4">{eco.bankDashboard.colAmount}</th>
                  <th className="py-3 px-4">{eco.bankDashboard.colScore}</th>
                  <th className="py-3 px-4">{eco.bankDashboard.colChannel}</th>
                  <th className="py-3 px-4">{eco.bankDashboard.colTriage}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filtered.map((ev) => {
                  const isSel = selected?.eventId === ev.eventId;
                  const tierColor =
                    ev.riskTier === 'CRITICAL'
                      ? 'text-rose-600 dark:text-rose-400'
                      : ev.riskTier === 'HIGH'
                        ? 'text-orange-600 dark:text-orange-400'
                        : ev.riskTier === 'MEDIUM'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400';

                  return (
                    <tr
                      key={ev.eventId}
                      onClick={() => setSelected(ev)}
                      className={`cursor-pointer transition-colors ${
                        isSel
                          ? 'bg-indigo-50/70 dark:bg-indigo-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <p className="font-mono font-semibold text-slate-900 dark:text-white">
                          {ev.beneficiaryUpiId}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[240px]">
                          {localizeFeedMessage(ev.topReason, language, ev.riskTier)}
                        </p>
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                        ₹{ev.amount.toLocaleString('en-IN')}
                      </td>
                      <td className={`py-3 px-4 font-bold tabular-nums ${tierColor}`}>
                        {ev.riskScore}/100 · {eco.riskTiers[ev.riskTier]}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {ev.channel === 'consumer_consented'
                          ? eco.bankDashboard.channelConsumer
                          : eco.bankDashboard.channelBankSim}
                      </td>
                      <td className="py-3 px-4 uppercase font-semibold text-slate-600 dark:text-slate-300">
                        {eco.triageStatuses[ev.triageStatus]}
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">
                      {eco.bankMonitoring.emptyFilter}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Event Inspector Drawer */}
        <aside className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 self-start">
          {!selected ? (
            <div className="py-10 text-center space-y-2">
              <ShieldAlert className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.bankMonitoring.inspectorEmpty}
              </p>
            </div>
          ) : (
            <>
              <div>
                <p className="text-[11px] font-mono text-slate-500">{selected.eventId}</p>
                <h2 className="text-base font-bold font-mono text-slate-900 dark:text-white mt-0.5 break-all">
                  {selected.beneficiaryUpiId}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {localizeFeedMessage(selected.topReason, language, selected.riskTier)}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {eco.bankMonitoring.explainableScore} ({selected.riskScore}/100)
                </p>
                {[
                  { label: eco.bankMonitoring.pillarRule, val: selected.ruleScore, max: 35 },
                  { label: eco.bankMonitoring.pillarBeneficiary, val: selected.beneficiaryScore, max: 35 },
                  { label: eco.bankMonitoring.pillarBehavioural, val: selected.behaviouralScore, max: 15 },
                  { label: eco.bankMonitoring.pillarNetwork, val: selected.networkScore, max: 15 },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">{bar.label}</span>
                      <span className="font-mono font-bold tabular-nums">
                        {bar.val}/{bar.max}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 dark:bg-indigo-500"
                        style={{ width: `${Math.min(100, (bar.val / bar.max) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleEscalateToCase(selected)}
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FolderPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{eco.bankMonitoring.escalateBtn}</span>
                </button>

                {canModify && (
                  <div className="grid grid-cols-3 gap-2">
                    {(['monitoring', 'escalated', 'cleared'] as MonitoringTriageStatus[]).map(
                      (status) => (
                        <button
                          key={status}
                          type="button"
                          disabled={busy}
                          onClick={() => void handleTriageUpdate(selected.eventId, status)}
                          className="min-h-[36px] px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer"
                        >
                          {eco.triageStatuses[status]}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

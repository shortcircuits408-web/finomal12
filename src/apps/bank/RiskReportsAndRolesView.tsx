import { useState, type FormEvent } from 'react';
import { Download, Shield, UserPlus } from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import { syncBankUserToFirestore } from '../../lib/firebase';
import type { BankRole, BankUserRecord, Language } from '../../shared/types';
import type { IntelligenceReportResponse } from './types';

interface RiskReportsViewProps {
  language: Language;
  reportData: IntelligenceReportResponse | null;
}

export function RiskIntelligenceReportsView({ language, reportData }: RiskReportsViewProps) {
  const eco = getEcosystemCopy(language);

  const handleDownloadJson = () => {
    if (!reportData) return;
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finomal-intelligence-report-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCsv = () => {
    if (!reportData) return;
    const rows = [
      ['eventId', 'beneficiaryUpiId', 'amountInr', 'riskScore', 'riskTier', 'channel', 'triageStatus', 'createdAt'],
      ...reportData.highRiskTransactions.map((tx) => [
        tx.eventId,
        tx.beneficiaryUpiId,
        String(tx.amount),
        String(tx.riskScore),
        tx.riskTier,
        tx.channel,
        tx.triageStatus,
        tx.analyzedAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finomal-high-risk-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const summary = reportData?.dailySummary;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.bankReports.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.bankReports.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!reportData}
            onClick={handleDownloadCsv}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.bankReports.exportCsv}</span>
          </button>
          <button
            type="button"
            disabled={!reportData}
            onClick={handleDownloadJson}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.bankReports.exportJson}</span>
          </button>
        </div>
      </div>

      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500">{eco.bankReports.avgScore}</p>
            <p className="mt-1.5 text-2xl font-bold tabular-nums">{summary.averageRiskScore}/100</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500">{eco.bankReports.exposure}</p>
            <p className="mt-1.5 text-2xl font-bold text-rose-600 tabular-nums">
              ₹{summary.totalExposureInr.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500">{eco.bankReports.flaggedBeneficiaries}</p>
            <p className="mt-1.5 text-2xl font-bold tabular-nums">
              {reportData?.topSuspiciousBeneficiaries.length ?? 0}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500">{eco.bankReports.activeInvestigations}</p>
            <p className="mt-1.5 text-2xl font-bold text-indigo-600 tabular-nums">
              {reportData?.activeInvestigationsCount ?? 0}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {eco.bankReports.highCritTitle} ({reportData?.highRiskTransactions.length ?? 0})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">{eco.bankReports.colBeneficiary}</th>
                <th className="py-3 px-4">{eco.bankReports.colAmount}</th>
                <th className="py-3 px-4">{eco.bankReports.colRisk}</th>
                <th className="py-3 px-4">{eco.bankReports.colTopIndicator}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {(reportData?.highRiskTransactions ?? []).map((tx) => (
                <tr key={tx.eventId}>
                  <td className="py-3 px-4 font-mono font-semibold">{tx.beneficiaryUpiId}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">
                    ₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 font-bold text-rose-600 tabular-nums">
                    {eco.riskTiers[tx.riskTier]} ({tx.riskScore}/100)
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {localizeFeedMessage(tx.topReason, language, tx.riskTier)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface RoleManagementViewProps {
  role: BankRole;
  language: Language;
  users: BankUserRecord[];
  onRefresh: () => void;
}

export function RoleManagementView({ role, language, users, onRefresh }: RoleManagementViewProps) {
  const eco = getEcosystemCopy(language);
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [uid, setUid] = useState('');
  const [assignedRole, setAssignedRole] = useState<BankRole>('investigator');
  const [department, setDepartment] = useState('Fraud Operations');
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const handleAssign = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    try {
      const res = await apiRequest<{ user: BankUserRecord }>('/api/v1/bank/roles', {
        method: 'POST',
        requireAuth: true,
        body: {
          uid: uid.trim() || undefined,
          email: email.trim(),
          displayName: displayName.trim(),
          role: assignedRole,
          department: department.trim(),
          active: true,
        },
      });
      void syncBankUserToFirestore(res.user).catch(() => {});
      setMsg(`Assigned ${res.user.role} role to ${res.user.email}.`);
      setEmail('');
      setDisplayName('');
      setUid('');
      onRefresh();
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Unable to assign role.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.bankRoles.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.bankRoles.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {users.map((u) => (
            <div key={u.uid} className="p-4 flex items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{u.displayName}</p>
                <p className="font-mono text-slate-500 mt-0.5">{u.email}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {u.department} · UID: {u.uid}
                </p>
              </div>
              <div className="text-end shrink-0">
                <span className="font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {u.role}
                </span>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                  {u.active ? eco.common.active : eco.common.inactive}
                </p>
              </div>
            </div>
          ))}
        </div>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 self-start">
          <div className="flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {eco.bankRoles.assignTitle}
            </h2>
          </div>

          {role !== 'admin' ? (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 flex items-start gap-2">
              <Shield className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{eco.bankRoles.adminOnlyNote}</span>
            </div>
          ) : (
            <form onSubmit={(e) => void handleAssign(e)} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={eco.bankRoles.emailPlaceholder}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              />
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={eco.bankRoles.namePlaceholder}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              />
              <input
                type="text"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                placeholder={eco.bankRoles.uidPlaceholder}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono"
              />
              <select
                value={assignedRole}
                onChange={(e) => setAssignedRole(e.target.value as BankRole)}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              >
                <option value="analyst">{eco.auth.roleAnalyst}</option>
                <option value="investigator">{eco.auth.roleInvestigator}</option>
                <option value="admin">{eco.auth.roleAdmin}</option>
              </select>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder={eco.bankRoles.departmentPlaceholder}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
              />
              {err && <p className="text-xs text-rose-600">{err}</p>}
              {msg && <p className="text-xs text-emerald-600">{msg}</p>}
              <button
                type="submit"
                className="w-full min-h-[40px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                {eco.bankRoles.assignBtn}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

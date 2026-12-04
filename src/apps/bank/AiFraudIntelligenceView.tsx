import { useState, type FormEvent } from 'react';
import { Cpu, Flag, ShieldCheck, Users } from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import { syncBeneficiaryIntelToFirestore } from '../../lib/firebase';
import type {
  BankRole,
  BeneficiaryIntelRecord,
  Language,
  MonitoringEventRecord,
  RiskTier,
} from '../../shared/types';
import { validateUpiId } from '../../shared/upiParser';

interface AiFraudIntelligenceViewProps {
  uid: string;
  role: BankRole;
  language: Language;
  beneficiaries: BeneficiaryIntelRecord[];
  events: MonitoringEventRecord[];
  onRefresh: () => void;
}

export function AiFraudIntelligenceView({
  uid,
  role,
  language,
  beneficiaries,
  events,
  onRefresh,
}: AiFraudIntelligenceViewProps) {
  const eco = getEcosystemCopy(language);
  const [upiId, setUpiId] = useState('');
  const [label, setLabel] = useState('');
  const [riskTier, setRiskTier] = useState<RiskTier>('HIGH');
  const [riskScore, setRiskScore] = useState('78');
  const [clusterId, setClusterId] = useState('cluster_kyc_01');
  const [verifiedMerchant, setVerifiedMerchant] = useState(false);
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canModify = role === 'admin' || role === 'investigator';

  const suspiciousAccounts = Array.from(
    new Map(
      events
        .filter((e) => e.riskTier === 'HIGH' || e.riskTier === 'CRITICAL')
        .map((e) => [e.beneficiaryUpiId, e])
    ).values()
  );

  const handleFlagSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);

    const check = validateUpiId(upiId);
    if (!check.valid) {
      setErrorMsg(check.errorMessage ?? 'Invalid UPI ID.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ beneficiary: BeneficiaryIntelRecord }>(
        '/api/v1/bank/beneficiaries/flag',
        {
          method: 'POST',
          requireAuth: true,
          body: {
            upiId: check.normalized,
            label: label.trim() || check.normalized.split('@')[0],
            riskTier,
            riskScore: Number(riskScore),
            verifiedMerchant,
            clusterId: clusterId.trim() || undefined,
            summary: summary.trim() || 'Flagged via FINOMAL Bank Intelligence Console.',
          },
        }
      );

      void syncBeneficiaryIntelToFirestore(res.beneficiary, uid).catch(() => {});
      setStatusMsg(`Updated beneficiary intelligence for ${res.beneficiary.upiId}.`);
      setUpiId('');
      setLabel('');
      setSummary('');
      onRefresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update beneficiary.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.bankIntelligence.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.bankIntelligence.subtitle}
        </p>
      </div>

      {/* Central Engine Signal Architecture */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Cpu className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-wider">
              {eco.bankIntelligence.card1Title}
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {eco.bankIntelligence.card1Desc}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <Flag className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-wider">
              {eco.bankIntelligence.card2Title} ({suspiciousAccounts.length})
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {eco.bankIntelligence.card2Desc}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Users className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-xs font-bold uppercase tracking-wider">
              {eco.bankIntelligence.card3Title} ({beneficiaries.length})
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {eco.bankIntelligence.card3Desc}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shared Beneficiary Table */}
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {eco.bankIntelligence.registryTableTitle}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">{eco.bankIntelligence.colUpiLabel}</th>
                  <th className="py-3 px-4">{eco.bankIntelligence.colTierScore}</th>
                  <th className="py-3 px-4">{eco.bankIntelligence.colReports}</th>
                  <th className="py-3 px-4">{eco.bankIntelligence.colCluster}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {beneficiaries.map((b) => (
                  <tr
                    key={b.beneficiaryKey}
                    onClick={() => {
                      if (!canModify) return;
                      setUpiId(b.upiId);
                      setLabel(b.label);
                      setRiskTier(b.riskTier);
                      setRiskScore(String(b.riskScore));
                      setClusterId(b.clusterId ?? '');
                      setVerifiedMerchant(b.verifiedMerchant);
                      setSummary(b.summary);
                    }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <p className="font-mono font-semibold text-slate-900 dark:text-white">
                        {b.upiId}
                      </p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        {b.verifiedMerchant && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        )}
                        <span>{b.label}</span>
                      </p>
                    </td>
                    <td className="py-3 px-4 font-bold tabular-nums">
                      <span
                        className={
                          b.riskTier === 'CRITICAL'
                            ? 'text-rose-600'
                            : b.riskTier === 'HIGH'
                              ? 'text-orange-600'
                              : b.riskTier === 'MEDIUM'
                                ? 'text-amber-600'
                                : 'text-emerald-600'
                        }
                      >
                        {eco.riskTiers[b.riskTier]} ({b.riskScore}/100)
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums">{b.reportCount}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">
                      {b.clusterId ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Update / Flag Beneficiary Form */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 self-start">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {eco.bankIntelligence.formTitle}
          </h2>

          {!canModify ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {eco.bankIntelligence.readOnlyNote}
            </p>
          ) : (
            <form onSubmit={(e) => void handleFlagSubmit(e)} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {eco.bankIntelligence.upiIdLabel}
                </label>
                <input
                  type="text"
                  required
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="mule.account@okicici"
                  className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {eco.bankIntelligence.entityLabel}
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Suspected KYC Mule"
                  className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {eco.bankIntelligence.riskTierLabel}
                  </label>
                  <select
                    value={riskTier}
                    onChange={(e) => setRiskTier(e.target.value as RiskTier)}
                    className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
                  >
                    <option value="LOW">{eco.riskTiers.LOW}</option>
                    <option value="MEDIUM">{eco.riskTiers.MEDIUM}</option>
                    <option value="HIGH">{eco.riskTiers.HIGH}</option>
                    <option value="CRITICAL">{eco.riskTiers.CRITICAL}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {eco.bankIntelligence.baseScoreLabel}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={riskScore}
                    onChange={(e) => setRiskScore(e.target.value)}
                    className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {eco.bankIntelligence.clusterIdLabel}
                </label>
                <input
                  type="text"
                  value={clusterId}
                  onChange={(e) => setClusterId(e.target.value)}
                  placeholder="cluster_kyc_01"
                  className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs font-mono"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedMerchant}
                  onChange={(e) => setVerifiedMerchant(e.target.checked)}
                />
                <span>{eco.bankIntelligence.verifiedMerchantLabel}</span>
              </label>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {eco.bankIntelligence.summaryLabel}
                </label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={eco.bankIntelligence.summaryPlaceholder}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-2.5 text-xs"
                />
              </div>

              {errorMsg && <p className="text-xs text-rose-600">{errorMsg}</p>}
              {statusMsg && <p className="text-xs text-emerald-600">{statusMsg}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                {submitting ? eco.bankIntelligence.savingBtn : eco.bankIntelligence.saveBtn}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

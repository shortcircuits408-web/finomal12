import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Network,
  Search,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { getLocalizedRiskReason } from '../../i18n/riskLocalization';
import { apiRequest } from '../../lib/apiClient';
import type { Language } from '../../shared/types';
import { validateUpiId } from '../../shared/upiParser';
import type { BeneficiaryAnalysisResponse } from './types';

interface BeneficiaryRiskViewProps {
  language: Language;
  onPrefillCheck: (upiId: string) => void;
}

const SAMPLE_BENEFICIARIES = [
  'annapoorna.tiffin@okaxis',
  'quick.refund.help@ybl',
  'kyc.verify.urgent99@paytm',
  'prize.claim.desk@okicici',
];

export function BeneficiaryRiskView({ language, onPrefillCheck }: BeneficiaryRiskViewProps) {
  const eco = getEcosystemCopy(language);
  const [queryUpi, setQueryUpi] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<BeneficiaryAnalysisResponse | null>(null);

  const inspectBeneficiary = async (targetUpi: string) => {
    const check = validateUpiId(targetUpi);
    if (!check.valid) {
      setError(check.errorMessage ?? 'Please enter a valid UPI ID (e.g., name@okaxis).');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest<BeneficiaryAnalysisResponse>(
        `/api/v1/consumer/beneficiary?upiId=${encodeURIComponent(check.normalized)}`,
        { requireAuth: true }
      );
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to inspect beneficiary right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void inspectBeneficiary(queryUpi);
  };

  const tierValue = data?.intelRecord?.riskTier ?? data?.syntheticMatch?.riskTier;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.consumerBeneficiary.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.consumerBeneficiary.subtitle}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={queryUpi}
              onChange={(e) => setQueryUpi(e.target.value)}
              placeholder={eco.consumerBeneficiary.placeholder}
              aria-label={eco.consumerBeneficiary.title}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 ps-10 pe-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
          >
            {loading ? eco.consumerBeneficiary.inspectingBtn : eco.consumerBeneficiary.analyseBtn}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            {eco.consumerBeneficiary.sampleIdsLabel}
          </span>
          {SAMPLE_BENEFICIARIES.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setQueryUpi(sample);
                void inspectBeneficiary(sample);
              }}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-500 font-mono text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200"
          >
            {error}
          </div>
        )}
      </form>

      {data && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {eco.consumerBeneficiary.summaryKicker}
              </p>
              <h2 className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                {data.upiId}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onPrefillCheck(data.upiId)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
            >
              {eco.consumerBeneficiary.runFullCheckBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.consumerBeneficiary.pspValidation}
              </p>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <CheckCircle2
                  className={`w-4 h-4 ${data.recognizedHandle ? 'text-emerald-600' : 'text-amber-600'}`}
                  aria-hidden="true"
                />
                <span>
                  {data.recognizedHandle
                    ? eco.consumerBeneficiary.recognizedPsp
                    : eco.consumerBeneficiary.uncommonPsp}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.consumerBeneficiary.reportedRiskRecords}
              </p>
              {data.intelRecord || data.syntheticMatch ? (
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  {(data.intelRecord?.verifiedMerchant || data.syntheticMatch?.verifiedMerchant) ? (
                    <UserCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-rose-600" aria-hidden="true" />
                  )}
                  <span>
                    {data.intelRecord?.reportCount ?? data.syntheticMatch?.reportCount ?? 0}{' '}
                    {eco.common.reportsCountSuffix} ·{' '}
                    {tierValue ? eco.riskTiers[tierValue] : ''}
                  </span>
                </div>
              ) : (
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {eco.consumerBeneficiary.notInRegistry}
                </p>
              )}
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.consumerBeneficiary.networkRelationships}
              </p>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                <Network
                  className={`w-4 h-4 ${
                    data.relationshipSignals.connectedFlaggedCount > 0
                      ? 'text-rose-600'
                      : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {data.relationshipSignals.connectedFlaggedCount}{' '}
                  {eco.consumerBeneficiary.flaggedLinks}
                  {data.relationshipSignals.potentialMuleChain
                    ? ` ${eco.consumerBeneficiary.mulePattern}`
                    : ''}
                </span>
              </div>
            </div>
          </div>

          {(data.intelRecord || data.syntheticMatch) && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                {eco.consumerBeneficiary.registryLabelPrefix}{' '}
                {data.intelRecord?.label ?? data.syntheticMatch?.label}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {data.intelRecord?.summary ?? data.syntheticMatch?.summary}
              </p>
            </div>
          )}

          {data.reasons.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {eco.consumerBeneficiary.suspiciousSignals}
              </h3>
              <div className="space-y-2">
                {data.reasons.map((r) => {
                  const loc = getLocalizedRiskReason(r, language);
                  return (
                    <div
                      key={`${r.code}-${r.titleEn}`}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-2.5"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {loc.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{loc.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

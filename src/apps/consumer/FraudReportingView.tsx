import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Flag, ShieldAlert } from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { apiRequest } from '../../lib/apiClient';
import { mirrorFraudReportToFirestore } from '../../lib/firebase';
import type { FraudReportRecord, FraudReportType, Language } from '../../shared/types';
import { detectSensitiveCredentialInput, validateUpiId } from '../../shared/upiParser';

interface FraudReportingViewProps {
  language: Language;
  prefillUpiId?: string;
  prefillAmount?: number | null;
  reports: FraudReportRecord[];
  onReportSubmitted: () => void;
}

const FRAUD_TYPE_KEYS: FraudReportType[] = [
  'kyc_scam',
  'refund_trap',
  'lottery_advance',
  'marketplace_fraud',
  'impersonation',
  'other',
];

export function FraudReportingView({
  language,
  prefillUpiId,
  prefillAmount,
  reports,
  onReportSubmitted,
}: FraudReportingViewProps) {
  const eco = getEcosystemCopy(language);
  const fraudTypeOptions = FRAUD_TYPE_KEYS.map((value) => ({
    value,
    label: eco.consumerReports.fraudTypes[value],
  }));
  const [suspectUpiId, setSuspectUpiId] = useState(prefillUpiId ?? '');
  const [fraudType, setFraudType] = useState<FraudReportType>('kyc_scam');
  const [amountLost, setAmountLost] = useState(prefillAmount ? String(prefillAmount) : '');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefillUpiId) setSuspectUpiId(prefillUpiId);
    if (prefillAmount) setAmountLost(String(prefillAmount));
  }, [prefillUpiId, prefillAmount]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const upiCheck = validateUpiId(suspectUpiId);
    if (!upiCheck.valid) {
      setError(upiCheck.errorMessage ?? 'Please enter a valid suspect UPI ID.');
      return;
    }

    if (description.trim().length < 10) {
      setError('Please provide at least 10 characters describing what happened.');
      return;
    }

    if (detectSensitiveCredentialInput(description)) {
      setError('Do not include your UPI PIN, OTP, or card number in the description.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ report: FraudReportRecord }>('/api/v1/consumer/reports', {
        method: 'POST',
        requireAuth: true,
        body: {
          suspectUpiId: upiCheck.normalized,
          fraudType,
          description: description.trim(),
          amountLost: amountLost ? Number(amountLost) : undefined,
        },
      });

      // Mirror report into Firestore for cross-session persistence
      await mirrorFraudReportToFirestore(res.report).catch(() => {});

      setSuccessMsg(
        `Complaint ${res.report.reportId} submitted to FINOMAL Bank Intelligence investigation queue.`
      );
      setSuspectUpiId('');
      setAmountLost('');
      setDescription('');
      onReportSubmitted();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit fraud complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.consumerReports.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.consumerReports.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="lg:col-span-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-rose-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {eco.consumerReports.formTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rep-upi"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {eco.consumerReports.suspectUpiLabel} <span className="text-rose-500">*</span>
              </label>
              <input
                id="rep-upi"
                type="text"
                required
                value={suspectUpiId}
                onChange={(e) => setSuspectUpiId(e.target.value)}
                placeholder="suspect@okicici"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="rep-type"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {eco.consumerReports.fraudTypeLabel}
              </label>
              <select
                id="rep-type"
                value={fraudType}
                onChange={(e) => setFraudType(e.target.value as FraudReportType)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {fraudTypeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rep-amount"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerReports.amountInvolvedLabel}
            </label>
            <input
              id="rep-amount"
              type="number"
              min="0"
              max="10000000"
              value={amountLost}
              onChange={(e) => setAmountLost(e.target.value)}
              placeholder="0"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="rep-desc"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerReports.whatHappenedLabel} <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="rep-desc"
              rows={4}
              required
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={eco.consumerReports.whatHappenedPlaceholder}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200"
            >
              {error}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {submitting ? eco.consumerReports.submittingBtn : eco.consumerReports.submitBtn}
          </button>
        </form>

        {/* Complaint Tracker */}
        <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {eco.consumerReports.trackerTitle} ({reports.length})
            </h2>
          </div>

          {reports.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
              {eco.consumerReports.emptyReports}
            </p>
          ) : (
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {reports.map((rep) => (
                <div
                  key={rep.reportId}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-slate-900 dark:text-white truncate">
                      {rep.suspectUpiId}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      {eco.reportStatuses[rep.status]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {rep.description}
                  </p>
                  {rep.resolutionSummary && (
                    <div className="pt-1 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-start gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {eco.consumerReports.bankResponsePrefix} {rep.resolutionSummary}
                      </span>
                    </div>
                  )}
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    {new Date(rep.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

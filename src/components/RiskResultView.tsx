import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type { Language, RiskEvaluationResult, UserDecision } from '../shared/types';
import { buildUpiDeepLink } from '../shared/upiParser';
import { getRiskVisualMeta } from './RiskBadgeText';

interface RiskResultViewProps {
  result: RiskEvaluationResult | null;
  loading: boolean;
  error: string | null;
  isOffline: boolean;
  language: Language;
  onRetry: () => void;
  onBack: () => void;
  onRecordDecision: (evaluationId: string, decision: UserDecision) => Promise<void>;
  t: TranslationStrings;
}

export function RiskResultView({
  result,
  loading,
  error,
  isOffline,
  language,
  onRetry,
  onBack,
  onRecordDecision,
  t,
}: RiskResultViewProps) {
  const [decisionStatus, setDecisionStatus] = useState<UserDecision>('pending');
  const [showHandoffModal, setShowHandoffModal] = useState(false);
  const [copiedUri, setCopiedUri] = useState(false);
  const [handoffTriggered, setHandoffTriggered] = useState(false);

  if (loading) {
    return (
      <section
        aria-live="polite"
        className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center"
      >
        <div className="w-12 h-12 rounded-full border-2 border-blue-700 border-t-transparent animate-spin mx-auto" />
        <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
          {t.analyzingTitle}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{t.analyzingDesc}</p>
      </section>
    );
  }

  if (error || !result) {
    return (
      <section
        role="alert"
        className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.errorTitle}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {isOffline ? t.offlineBanner : error || 'Service unavailable.'}
            </p>
            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.categoryShortLabels.UNKNOWN}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            {t.backBtn}
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>{t.retryBtn}</span>
          </button>
        </div>
      </section>
    );
  }

  const visual = getRiskVisualMeta(result.category);
  const VerdictIcon = visual.Icon;
  const headline = language === 'ta' ? result.headlineTa : result.headlineEn;
  const guidance = language === 'ta' ? result.guidanceTa : result.guidanceEn;
  const safetyReminder = language === 'ta' ? result.safetyReminderTa : result.safetyReminderEn;

  const upiDeepLink = buildUpiDeepLink({
    upiId: result.upiId,
    displayName: result.displayName,
    amount: result.amount,
    currency: result.currency,
  });

  const handleCancelPayment = async () => {
    setDecisionStatus('cancelled');
    await onRecordDecision(result.evaluationId, 'cancelled');
  };

  const handleOpenHandoff = () => {
    setShowHandoffModal(true);
  };

  const handleConfirmOpenUpi = async () => {
    setDecisionStatus('continued_to_upi');
    setHandoffTriggered(true);
    await onRecordDecision(result.evaluationId, 'continued_to_upi');
  };

  const handleCopyIntent = async () => {
    try {
      await navigator.clipboard.writeText(upiDeepLink);
      setCopiedUri(true);
      setTimeout(() => setCopiedUri(false), 2000);
    } catch {
      // Clipboard blocked in some browsers
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.backBtn}</span>
        </button>

        {result.isSyntheticDemo && (
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {t.syntheticTag}
          </span>
        )}
      </div>

      <section
        aria-labelledby="risk-verdict-heading"
        data-testid="risk-result-card"
        data-risk-category={result.category}
        className={`rounded-2xl border p-6 md:p-8 ${visual.surfaceClass}`}
      >
        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${visual.iconWrapClass}`}
          >
            <VerdictIcon className="w-6 h-6" aria-hidden="true" />
          </div>

          <div className="flex-1 min-w-0">
            <p className={`text-xs font-semibold tracking-wide ${visual.textClass}`}>
              {t.categoryShortLabels[result.category]}
            </p>
            <h1
              id="risk-verdict-heading"
              className="mt-1 text-xl md:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {headline}
            </h1>
            <p className="mt-2.5 text-sm md:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {guidance}
            </p>

            <dl className="mt-5 pt-4 border-t border-slate-900/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="text-xs text-slate-600 dark:text-slate-400">{t.fieldUpiId}</dt>
                <dd className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white break-all">
                  {result.upiId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600 dark:text-slate-400">{t.fieldDisplayName}</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-white">
                  {result.displayName || t.notProvided}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600 dark:text-slate-400">{t.fieldAmount}</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                  {result.amount !== null
                    ? `₹${result.amount.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`
                    : t.notProvided}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-start gap-2">
              <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{safetyReminder}</span>
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label={t.decisionHeading}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6"
      >
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {t.decisionHeading}
        </h2>

        {decisionStatus === 'cancelled' && (
          <div
            role="status"
            className="mt-3 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100 flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{t.cancelledSuccessMsg}</span>
          </div>
        )}

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCancelPayment}
            className={`flex-1 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              result.category === 'HIGH_RISK' || result.category === 'SUSPICIOUS'
                ? 'bg-rose-700 hover:bg-rose-800 text-white'
                : 'border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <XCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.cancelPaymentBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenHandoff}
            className={`flex-1 min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              result.category === 'HIGH_RISK'
                ? 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                : 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
            }`}
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>{t.continueToUpiBtn}</span>
          </button>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {t.reasonsHeading}
        </h2>
        <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {result.reasons.map((reason) => {
            const rTitle = language === 'ta' ? reason.titleTa : reason.titleEn;
            const rDetail = language === 'ta' ? reason.detailTa : reason.detailEn;
            return (
              <div key={reason.code} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                <span
                  className={`mt-0.5 shrink-0 ${
                    reason.severity === 'critical'
                      ? 'text-rose-600 dark:text-rose-400'
                      : reason.severity === 'warning'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{rTitle}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{rDetail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.checkedHeading}
          </h2>
          <ul className="mt-4 space-y-3.5">
            {result.indicatorsChecked.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    item.status === 'checked'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {language === 'ta' ? item.nameTa : item.nameEn}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {language === 'ta' ? item.summaryTa : item.summaryEn}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.unavailableHeading}
          </h2>
          <ul className="mt-4 space-y-3.5">
            {result.indicatorsUnavailable.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <Info
                  className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {language === 'ta' ? item.nameTa : item.nameEn}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {language === 'ta' ? item.summaryTa : item.summaryEn}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            {t.modelBaselineLabel}:{' '}
            {language === 'ta'
              ? result.mlFeaturesSummary.calibrationNoticeTa
              : result.mlFeaturesSummary.calibrationNoticeEn}
          </p>
        </section>
      </div>

      {showHandoffModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="handoff-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-6">
            <h3
              id="handoff-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              {t.handoffModalTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t.handoffModalBody}</p>

            <ul className="mt-4 space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{t.handoffChecklist1}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{t.handoffChecklist2}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{t.handoffChecklist3}</span>
              </li>
            </ul>

            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {t.generatedIntentLabel}
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs font-mono text-slate-800 dark:text-slate-200 break-all">
                  {upiDeepLink}
                </code>
                <button
                  type="button"
                  onClick={handleCopyIntent}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 shrink-0"
                >
                  {copiedUri ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUri ? t.copiedLabel : t.copyIntentBtn}</span>
                </button>
              </div>
            </div>

            {handoffTriggered && (
              <p
                role="status"
                className="mt-3 text-xs text-emerald-700 dark:text-emerald-400 font-medium"
              >
                {t.handoffPreparedMsg}
              </p>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowHandoffModal(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                {t.closeBtn}
              </button>
              <a
                href={upiDeepLink}
                onClick={() => {
                  void handleConfirmOpenUpi();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>{t.confirmOpenUpiBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

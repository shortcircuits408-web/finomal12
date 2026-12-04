import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Flag,
  Info,
  Network,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { getLocalizedRiskReason, getLocalizedRiskVerdict } from '../../i18n/riskLocalization';
import type { TranslationStrings } from '../../i18n/translations';
import type {
  CheckSource,
  Language,
  ParsedUpiPayload,
  RiskTier,
  UserDecision,
} from '../../shared/types';
import {
  buildUpiDeepLink,
  detectSensitiveCredentialInput,
  validateUpiId,
} from '../../shared/upiParser';
import type { ConsumerAnalyzeResponse } from './types';

interface TransactionSafetyCheckViewProps {
  initialDraft: {
    payload: ParsedUpiPayload;
    source: CheckSource;
  } | null;
  defaultConsentShare: boolean;
  language: Language;
  t: TranslationStrings;
  loading: boolean;
  error: string | null;
  result: ConsumerAnalyzeResponse | null;
  onOpenScanner: () => void;
  onRunCheck: (input: {
    upiId: string;
    displayName: string | null;
    amount: number | null;
    currency: string;
    note: string | null;
    source: CheckSource;
    consentShareWithBank: boolean;
  }) => void;
  onRecordDecision: (evaluationId: string, decision: UserDecision) => void;
  onPrefillReport: (upiId: string, amount?: number | null) => void;
  onClearResult: () => void;
}

function getTierStyles(tier: RiskTier, labels: Record<RiskTier, string>) {
  switch (tier) {
    case 'CRITICAL':
      return {
        border: 'border-rose-300 dark:border-rose-800',
        bg: 'bg-rose-50 dark:bg-rose-950/60',
        text: 'text-rose-900 dark:text-rose-100',
        stroke: '#e11d48',
        label: labels.CRITICAL,
      };
    case 'HIGH':
      return {
        border: 'border-orange-300 dark:border-orange-800',
        bg: 'bg-orange-50 dark:bg-orange-950/60',
        text: 'text-orange-900 dark:text-orange-100',
        stroke: '#ea580c',
        label: labels.HIGH,
      };
    case 'MEDIUM':
      return {
        border: 'border-amber-300 dark:border-amber-800',
        bg: 'bg-amber-50 dark:bg-amber-950/60',
        text: 'text-amber-900 dark:text-amber-100',
        stroke: '#d97706',
        label: labels.MEDIUM,
      };
    default:
      return {
        border: 'border-emerald-300 dark:border-emerald-800',
        bg: 'bg-emerald-50 dark:bg-emerald-950/60',
        text: 'text-emerald-900 dark:text-emerald-100',
        stroke: '#059669',
        label: labels.LOW,
      };
  }
}

export function TransactionSafetyCheckView({
  initialDraft,
  defaultConsentShare,
  language,
  loading,
  error,
  result,
  onOpenScanner,
  onRunCheck,
  onRecordDecision,
  onPrefillReport,
  onClearResult,
}: TransactionSafetyCheckViewProps) {
  const eco = getEcosystemCopy(language);
  const [upiId, setUpiId] = useState(initialDraft?.payload.upiId ?? '');
  const [displayName, setDisplayName] = useState(initialDraft?.payload.displayName ?? '');
  const [amountStr, setAmountStr] = useState(
    initialDraft?.payload.amount ? String(initialDraft.payload.amount) : ''
  );
  const [note, setNote] = useState(initialDraft?.payload.note ?? '');
  const [source, setSource] = useState<CheckSource>(initialDraft?.source ?? 'manual_upi');
  const [consentShare, setConsentShare] = useState<boolean>(defaultConsentShare);
  const [formError, setFormError] = useState<string | null>(null);
  const [decisionNote, setDecisionNote] = useState<string | null>(null);

  useEffect(() => {
    if (initialDraft) {
      setUpiId(initialDraft.payload.upiId);
      setDisplayName(initialDraft.payload.displayName ?? '');
      setAmountStr(initialDraft.payload.amount ? String(initialDraft.payload.amount) : '');
      setNote(initialDraft.payload.note ?? '');
      setSource(initialDraft.source);
    }
  }, [initialDraft]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setDecisionNote(null);

    const vpaCheck = validateUpiId(upiId);
    if (!vpaCheck.valid) {
      setFormError(vpaCheck.errorMessage ?? 'Please enter a valid UPI ID (e.g., merchant@okaxis).');
      return;
    }

    if (
      (displayName && detectSensitiveCredentialInput(displayName)) ||
      (note && detectSensitiveCredentialInput(note))
    ) {
      setFormError('FINOMAL never collects UPI PINs, OTPs, or card numbers.');
      return;
    }

    let parsedAmount: number | null = null;
    if (amountStr.trim()) {
      const n = Number(amountStr);
      if (!Number.isFinite(n) || n <= 0 || n > 1_000_000) {
        setFormError('Amount must be between ₹1 and ₹10,00,000.');
        return;
      }
      parsedAmount = Math.round(n * 100) / 100;
    }

    onRunCheck({
      upiId: vpaCheck.normalized,
      displayName: displayName.trim() || null,
      amount: parsedAmount,
      currency: 'INR',
      note: note.trim() || null,
      source,
      consentShareWithBank: consentShare,
    });
  };

  const styles = result ? getTierStyles(result.riskTier, eco.riskTiers) : null;
  const localizedVerdict = result ? getLocalizedRiskVerdict(result, language) : null;
  const deepLink =
    result &&
    buildUpiDeepLink({
      upiId: result.upiId,
      displayName: result.displayName,
      amount: result.amount,
      currency: result.currency,
      note: null,
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.consumerCheck.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.consumerCheck.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenScanner}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <QrCode className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <span>{eco.consumerCheck.scanQrBtn}</span>
        </button>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="tx-upi-id"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerCheck.receiverUpiLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              id="tx-upi-id"
              type="text"
              required
              value={upiId}
              onChange={(e) => {
                setUpiId(e.target.value);
                if (source !== 'manual_upi') setSource('manual_upi');
              }}
              placeholder="e.g. merchant@okaxis or kyc.verify.urgent99@paytm"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="tx-amount"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerCheck.amountLabel}
            </label>
            <input
              id="tx-amount"
              type="number"
              min="1"
              max="1000000"
              step="0.01"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              placeholder="e.g. 2500"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="tx-display-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerCheck.displayNameLabel}
            </label>
            <input
              id="tx-display-name"
              type="text"
              maxLength={100}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Annapoorna Tiffin Centre"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="tx-note"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerCheck.noteLabel}
            </label>
            <input
              id="tx-note"
              type="text"
              maxLength={140}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Invoice #402 or Refund claim"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 cursor-pointer">
          <input
            type="checkbox"
            checked={consentShare}
            onChange={(e) => setConsentShare(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">
              {eco.consumerCheck.consentTitle}
            </strong>{' '}
            {eco.consumerCheck.consentBody}
          </span>
        </label>

        {(formError || error) && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200"
          >
            {formError || error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3">
          {result && (
            <button
              type="button"
              onClick={onClearResult}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {eco.consumerCheck.resetBtn}
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? eco.consumerCheck.analysingBtn : eco.consumerCheck.analyseBtn}</span>
          </button>
        </div>
      </form>

      {/* Live AI Fraud Result Card */}
      {result && styles && localizedVerdict && (
        <section
          aria-label="AI Fraud Analysis Result"
          className={`rounded-2xl border ${styles.border} bg-white dark:bg-slate-900 overflow-hidden shadow-sm`}
        >
          {/* Alert Header */}
          <div className={`${styles.bg} p-5 sm:p-6 border-b ${styles.border}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  {result.riskTier === 'CRITICAL' || result.riskTier === 'HIGH' ? (
                    <AlertOctagon className={`w-5 h-5 ${styles.text}`} aria-hidden="true" />
                  ) : result.riskTier === 'MEDIUM' ? (
                    <AlertTriangle className={`w-5 h-5 ${styles.text}`} aria-hidden="true" />
                  ) : (
                    <ShieldCheck className={`w-5 h-5 ${styles.text}`} aria-hidden="true" />
                  )}
                  <span className={`text-xs font-bold uppercase tracking-wider ${styles.text}`}>
                    {eco.consumerCheck.alertPrefix} · {styles.label}
                  </span>
                </div>
                <h2 className={`text-xl font-bold ${styles.text}`}>
                  {localizedVerdict.headline}
                </h2>
                <p className={`text-sm ${styles.text} opacity-90`}>{localizedVerdict.guidance}</p>
              </div>

              {/* 0-100 Score Ring */}
              <div className="flex items-center gap-3 bg-white/80 dark:bg-slate-950/70 rounded-2xl px-4 py-3 border border-slate-200/70 dark:border-slate-800 shrink-0">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    className="text-slate-200 dark:text-slate-800"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke={styles.stroke}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${(2 * Math.PI * 22 * result.riskScore) / 100} 200`}
                  />
                </svg>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {eco.consumerCheck.riskScoreLabel}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                    {result.riskScore}
                    <span className="text-xs font-medium text-slate-500">/100</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* 4-Pillar Score Breakdown */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {eco.consumerCheck.breakdownTitle}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: eco.consumerCheck.pillarRule, val: result.scoreBreakdown.ruleScore, max: 35 },
                  {
                    label: eco.consumerCheck.pillarBeneficiary,
                    val: result.scoreBreakdown.beneficiaryScore,
                    max: 35,
                  },
                  {
                    label: eco.consumerCheck.pillarBehavioural,
                    val: result.scoreBreakdown.behaviouralScore,
                    max: 15,
                  },
                  {
                    label: eco.consumerCheck.pillarNetwork,
                    val: result.scoreBreakdown.networkScore,
                    max: 15,
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {pillar.label}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                        {pillar.val}/{pillar.max}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-600 dark:bg-blue-500"
                        style={{ width: `${Math.min(100, (pillar.val / pillar.max) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Explainable Suspicious Indicators & Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {eco.consumerCheck.detectedIndicators} ({result.reasons.length})
                </h3>
                {result.reasons.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {eco.consumerCheck.noIndicators}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {result.reasons.map((r) => {
                      const loc = getLocalizedRiskReason(r, language);
                      return (
                        <div
                          key={`${r.code}-${r.titleEn}`}
                          className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-start gap-2.5"
                        >
                          {r.severity === 'critical' ? (
                            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : r.severity === 'warning' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">
                              {loc.title}{' '}
                              {typeof r.points === 'number' && r.points > 0 && (
                                <span className="font-mono text-rose-600 dark:text-rose-400">
                                  (+{r.points})
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                              {loc.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {eco.consumerCheck.recommendationsTitle}
                  </h3>
                  <ul className="space-y-2">
                    {result.recommendationsEn.map((rec) => (
                      <li
                        key={rec}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {result.networkSummary.connectedFlaggedCount > 0 && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5">
                    <Network className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs text-amber-900 dark:text-amber-200">
                      {eco.consumerCheck.networkWarningPrefix}{' '}
                      <strong>{result.networkSummary.connectedFlaggedCount}</strong>{' '}
                      {eco.consumerCheck.networkWarningSuffix}
                    </p>
                  </div>
                )}

                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {result.sharedWithBank
                    ? eco.consumerCheck.sharedNotice
                    : eco.consumerCheck.privateNotice}
                </p>
              </div>
            </div>

            {decisionNote && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-200">
                {decisionNote}
              </div>
            )}

            {/* User Safety Actions */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onRecordDecision(result.evaluationId, 'cancelled');
                  setDecisionNote(eco.consumerCheck.cancelledFeedback);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <XCircle className="w-4 h-4" aria-hidden="true" />
                <span>{eco.consumerCheck.cancelSafelyBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onPrefillReport(result.upiId, result.amount)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Flag className="w-4 h-4" aria-hidden="true" />
                <span>{eco.consumerCheck.reportSuspiciousBtn}</span>
              </button>

              {deepLink && result.riskTier !== 'CRITICAL' && (
                <a
                  href={deepLink}
                  onClick={() => onRecordDecision(result.evaluationId, 'continued_to_upi')}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-2 ms-auto"
                >
                  <span>{eco.consumerCheck.proceedUpiBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

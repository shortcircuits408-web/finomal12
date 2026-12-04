import { useState, type FormEvent } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type { CheckSource, ParsedUpiPayload } from '../shared/types';
import { validateUpiId } from '../shared/upiParser';

interface ReviewDetailsCardProps {
  initialPayload: ParsedUpiPayload;
  source: CheckSource;
  onBack: () => void;
  onAnalyze: (input: {
    upiId: string;
    displayName: string | null;
    amount: number | null;
    currency: string;
    note: string | null;
    merchantCode: string | null;
    source: CheckSource;
  }) => void;
  t: TranslationStrings;
}

export function ReviewDetailsCard({
  initialPayload,
  source,
  onBack,
  onAnalyze,
  t,
}: ReviewDetailsCardProps) {
  const [upiId, setUpiId] = useState(initialPayload.upiId);
  const [displayName, setDisplayName] = useState(initialPayload.displayName ?? '');
  const [amountInput, setAmountInput] = useState(
    initialPayload.amount !== null ? String(initialPayload.amount) : ''
  );
  const [note, setNote] = useState(initialPayload.note ?? '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const check = validateUpiId(upiId);
    if (!check.valid) {
      setValidationError(check.errorMessage || 'Invalid UPI ID.');
      return;
    }

    let parsedAmount: number | null = null;
    if (amountInput.trim() !== '') {
      const n = Number(amountInput.trim());
      if (!Number.isFinite(n) || n <= 0 || n > 1_000_000) {
        setValidationError('Enter a valid amount between ₹1 and ₹10,00,000, or leave blank.');
        return;
      }
      parsedAmount = Math.round(n * 100) / 100;
    }

    onAnalyze({
      upiId: check.normalized,
      displayName: displayName.trim() || null,
      amount: parsedAmount,
      currency: initialPayload.currency || 'INR',
      note: note.trim() || null,
      merchantCode: initialPayload.merchantCode,
      source,
    });
  };

  return (
    <section
      aria-labelledby="review-details-heading"
      className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8"
    >
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white mb-4"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t.backBtn}</span>
      </button>

      <h1
        id="review-details-heading"
        className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white"
      >
        {t.reviewTitle}
      </h1>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{t.reviewSubtitle}</p>

      {initialPayload.warnings.length > 0 && (
        <div
          role="alert"
          className="mt-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm text-amber-800 dark:text-amber-200 space-y-1"
        >
          {initialPayload.warnings.map((w, idx) => (
            <p key={idx}>{w}</p>
          ))}
        </div>
      )}

      {validationError && (
        <div
          role="alert"
          className="mt-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-sm text-rose-800 dark:text-rose-200"
        >
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="review-upi-id"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
          >
            {t.fieldUpiId}
          </label>
          <input
            id="review-upi-id"
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="review-display-name"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.fieldDisplayName}
            </label>
            <input
              id="review-display-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={t.notProvided}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="review-amount"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.fieldAmount} ({initialPayload.currency})
            </label>
            <input
              id="review-amount"
              type="number"
              step="0.01"
              min="1"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder={t.notProvided}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="review-note"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.fieldNote}
            </label>
            <input
              id="review-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.notProvided}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <p className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
              {t.fieldMerchantCode}
            </p>
            <div className="min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-600 dark:text-slate-400 flex items-center">
              {initialPayload.merchantCode || t.notProvided}
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
          <ShieldCheck
            className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{t.privacyLine}</span>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t.cancelPaymentBtn}
          </button>
          <button
            type="submit"
            className="flex-1 min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
          >
            {t.analyzeRiskBtn}
          </button>
        </div>
      </form>
    </section>
  );
}

import { useState, type FormEvent } from 'react';
import { ArrowRight, Clock, QrCode, Search, ShieldCheck, Trash2 } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type {
  DemoQrTestCase,
  HistoryRecord,
  Language,
  ParsedUpiPayload,
} from '../shared/types';
import { validateUpiId } from '../shared/upiParser';
import { getRiskVisualMeta } from './RiskBadgeText';

interface HomeViewProps {
  onOpenScanner: () => void;
  onManualReview: (payload: ParsedUpiPayload) => void;
  onSelectHistoryItem: (record: HistoryRecord) => void;
  onViewAllHistory: () => void;
  onClearHistory: () => void;
  history: HistoryRecord[];
  demoCases: DemoQrTestCase[];
  language: Language;
  t: TranslationStrings;
}

export function HomeView({
  onOpenScanner,
  onManualReview,
  onSelectHistoryItem,
  onViewAllHistory,
  onClearHistory,
  history,
  demoCases,
  language,
  t,
}: HomeViewProps) {
  const [upiInput, setUpiInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleManualSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validation = validateUpiId(upiInput);
    if (!validation.valid) {
      setFormError(validation.errorMessage || 'Invalid UPI ID.');
      return;
    }

    let parsedAmount: number | null = null;
    if (amountInput.trim() !== '') {
      const n = Number(amountInput.trim());
      if (!Number.isFinite(n) || n <= 0 || n > 1_000_000) {
        setFormError('Enter an amount between ₹1 and ₹10,00,000, or leave blank.');
        return;
      }
      parsedAmount = Math.round(n * 100) / 100;
    }

    onManualReview({
      rawUri: `upi://pay?pa=${encodeURIComponent(validation.normalized)}`,
      upiId: validation.normalized,
      displayName: null,
      amount: parsedAmount,
      currency: 'INR',
      note: null,
      merchantCode: null,
      transactionRef: null,
      isValid: true,
      warnings: [],
    });
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              {t.demoNoticeBanner}
            </p>
            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenScanner}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <QrCode className="w-5 h-5" aria-hidden="true" />
                <span>{t.scanQrCta}</span>
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck
              className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{t.privacyLine}</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/finomal_shield_hero_1796412899908.jpg"
                alt="FINOMAL Shield protecting a UPI QR code check before payment"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-44 object-cover dark:opacity-90"
              />
            ) : (
              <div className="w-full h-44 bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-blue-700 dark:text-blue-400" />
              </div>
            )}

            <form onSubmit={handleManualSubmit} className="p-5 md:p-6 space-y-3.5">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.manualCheckTitle}
              </h2>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="manual-upi-input"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  {t.manualUpiLabel}
                </label>
                <input
                  id="manual-upi-input"
                  type="text"
                  value={upiInput}
                  onChange={(e) => setUpiInput(e.target.value)}
                  placeholder={t.manualUpiPlaceholder}
                  autoComplete="off"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="manual-amount-input"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  {t.manualAmountLabel}
                </label>
                <input
                  id="manual-amount-input"
                  type="number"
                  step="0.01"
                  min="1"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder={t.manualAmountPlaceholder}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{t.checkUpiBtn}</span>
              </button>

              {demoCases.length > 0 && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.quickDemoLabel}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {demoCases.map((demo) => (
                      <button
                        key={demo.id}
                        type="button"
                        onClick={() => {
                          setUpiInput(demo.upiId);
                          setAmountInput(demo.amount !== null ? String(demo.amount) : '');
                          setFormError(null);
                        }}
                        className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline py-1"
                      >
                        {language === 'ta' ? demo.labelTa : demo.labelEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <section
          aria-labelledby="recent-history-heading"
          className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6"
        >
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <h2
              id="recent-history-heading"
              className="text-base md:text-lg font-semibold text-slate-900 dark:text-white"
            >
              {t.recentHistoryTitle}
            </h2>
            <div className="flex items-center gap-3">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="text-xs font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400 inline-flex items-center gap-1 min-h-[36px]"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.clearHistoryBtn}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onViewAllHistory}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-1 min-h-[36px]"
              >
                <span>{t.viewAllHistory}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="py-10 text-center">
              <Clock className="w-8 h-8 mx-auto text-slate-400 mb-2" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {t.emptyHistoryTitle}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {t.emptyHistoryDesc}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {history.slice(0, 4).map((item) => {
                const visual = getRiskVisualMeta(item.category);
                const Icon = visual.Icon;
                return (
                  <li key={item.evaluationId}>
                    <button
                      type="button"
                      onClick={() => onSelectHistoryItem(item)}
                      className="w-full py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl px-2 -mx-2 transition-colors min-h-[56px]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${visual.iconWrapClass}`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-mono font-medium text-slate-900 dark:text-white truncate">
                            {item.upiId}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            <span className={`font-semibold ${visual.textClass}`}>
                              {t.categoryShortLabels[item.category]}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{t.decisionLabels[item.decision]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {item.amount !== null && (
                          <p className="text-sm font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </p>
                        )}
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {new Date(item.analyzedAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section
          aria-labelledby="safety-highlights-heading"
          className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6"
        >
          <h2
            id="safety-highlights-heading"
            className="text-base md:text-lg font-semibold text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800"
          >
            {t.safetyHighlightsTitle}
          </h2>
          <div className="mt-4 space-y-4">
            {t.safetyGuides.map((guide, index) => (
              <div key={guide.id} className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  0{index + 1}. {guide.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {guide.rule}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

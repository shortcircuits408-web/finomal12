import { useState } from 'react';
import { ChevronRight, Search, Trash2 } from 'lucide-react';
import { getEcosystemCopy, localizeFeedMessage } from '../../i18n/ecosystemLocalization';
import type { HistoryRecord, Language, RiskTier } from '../../shared/types';

interface ConsumerHistoryViewProps {
  history: HistoryRecord[];
  language: Language;
  onInspectRecord: (record: HistoryRecord) => void;
  onClearHistory: () => void;
}

const TIER_FILTERS: Array<'ALL' | RiskTier> = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export function ConsumerHistoryView({
  history,
  language,
  onInspectRecord,
  onClearHistory,
}: ConsumerHistoryViewProps) {
  const eco = getEcosystemCopy(language);
  const [tierFilter, setTierFilter] = useState<'ALL' | RiskTier>('ALL');
  const [search, setSearch] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = history.filter((item) => {
    const matchesTier = tierFilter === 'ALL' || item.riskTier === tierFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.upiId.toLowerCase().includes(q) ||
      (item.displayName && item.displayName.toLowerCase().includes(q));
    return matchesTier && matchesSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.consumerHistory.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.consumerHistory.subtitle}
          </p>
        </div>

        {history.length > 0 && !confirmClear && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eco.consumerHistory.clearBtn}</span>
          </button>
        )}
      </div>

      {confirmClear && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-rose-900 dark:text-rose-100">
            {eco.consumerHistory.confirmPrompt}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {eco.common.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                onClearHistory();
                setConfirmClear(false);
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
            >
              {eco.common.confirmClear}
            </button>
          </div>
        </div>
      )}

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
            placeholder={eco.consumerHistory.searchPlaceholder}
            aria-label={eco.consumerHistory.searchPlaceholder}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 ps-10 pe-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
          {TIER_FILTERS.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tierFilter === tier
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tier === 'ALL' ? eco.common.allFilter : eco.riskTiers[tier]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {eco.consumerHistory.emptyFilter}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {filtered.map((item) => {
            const tier = item.riskTier ?? 'LOW';
            const tierColor =
              tier === 'CRITICAL'
                ? 'text-rose-700 dark:text-rose-400'
                : tier === 'HIGH'
                  ? 'text-orange-700 dark:text-orange-400'
                  : tier === 'MEDIUM'
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400';

            return (
              <button
                key={item.evaluationId}
                type="button"
                onClick={() => onInspectRecord(item)}
                className="w-full p-4 flex items-center justify-between gap-3 text-start hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold font-mono text-slate-900 dark:text-white truncate">
                      {item.upiId}
                    </span>
                    {item.displayName && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate hidden sm:inline">
                        · {item.displayName}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {localizeFeedMessage(item.headlineEn, language, tier)} ·{' '}
                    {item.amount
                      ? `₹${item.amount.toLocaleString('en-IN')}`
                      : eco.common.noFixedAmount}{' '}
                    · <span>{eco.decisions[item.decision]}</span> ·{' '}
                    {new Date(item.analyzedAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-end">
                    <p className={`text-xs font-bold tabular-nums ${tierColor}`}>
                      {eco.riskTiers[tier]} · {item.riskScore ?? 0}/100
                    </p>
                    <p className="text-[11px] text-slate-400">{item.source}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Clock, Trash2 } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type { HistoryRecord, RiskCategory } from '../shared/types';
import { getRiskVisualMeta } from './RiskBadgeText';

interface HistoryViewProps {
  history: HistoryRecord[];
  onClearHistory: () => void;
  onSelectHistoryItem: (record: HistoryRecord) => void;
  t: TranslationStrings;
}

type HistoryFilter = 'ALL' | RiskCategory;

export function HistoryView({
  history,
  onClearHistory,
  onSelectHistoryItem,
  t,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<HistoryFilter>('ALL');

  const filtered =
    filter === 'ALL' ? history : history.filter((item) => item.category === filter);

  const filters: Array<{ id: HistoryFilter; label: string }> = [
    { id: 'ALL', label: t.filterAllLabel },
    { id: 'HIGH_RISK', label: t.categoryShortLabels.HIGH_RISK },
    { id: 'SUSPICIOUS', label: t.categoryShortLabels.SUSPICIOUS },
    { id: 'LOW_RISK_INDICATORS', label: t.categoryShortLabels.LOW_RISK_INDICATORS },
    { id: 'UNKNOWN', label: t.categoryShortLabels.UNKNOWN },
  ];

  return (
    <section
      aria-labelledby="history-page-heading"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1
            id="history-page-heading"
            className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white"
          >
            {t.recentHistoryTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.privacyPolicySummary}</p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-sm font-semibold inline-flex items-center gap-2 shrink-0"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>{t.clearHistoryBtn}</span>
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              filter === f.id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <Clock className="w-10 h-10 mx-auto text-slate-400 mb-3" aria-hidden="true" />
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            {t.emptyHistoryTitle}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {t.emptyHistoryDesc}
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {filtered.map((item) => {
            const visual = getRiskVisualMeta(item.category);
            const Icon = visual.Icon;
            return (
              <li key={item.evaluationId}>
                <button
                  type="button"
                  onClick={() => onSelectHistoryItem(item)}
                  className="w-full py-4 px-2 -mx-2 rounded-xl text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[64px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${visual.iconWrapClass}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-mono font-semibold text-slate-900 dark:text-white truncate">
                        {item.upiId}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className={`font-semibold ${visual.textClass}`}>
                          {t.categoryShortLabels[item.category]}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{t.decisionLabels[item.decision]}</span>
                        {item.displayName && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{item.displayName}</span>
                          </>
                        )}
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
                      {new Date(item.analyzedAt).toLocaleString()}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

import { ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_BY_CODE } from '../i18n/languages';
import type { Language } from '../shared/types';

interface FeedsLanguageButtonProps {
  language: Language;
  onClick: () => void;
  prefixLabel?: string;
  variant?: 'light' | 'dark' | 'minimal';
}

export function FeedsLanguageButton({
  language,
  onClick,
  prefixLabel = 'Feeds',
  variant = 'light',
}: FeedsLanguageButtonProps) {
  const meta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.en;

  const baseClass =
    variant === 'minimal'
      ? 'min-h-[36px] px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : 'min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <button
      type="button"
      onClick={onClick}
      data-testid="feeds-language-button"
      aria-label={`Change feeds language (current: ${meta.englishName})`}
      className={baseClass}
    >
      <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-slate-500 dark:text-slate-400 font-normal">
        {prefixLabel}:
      </span>
      <span className="truncate max-w-[120px]">{meta.nativeName}</span>
      <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
    </button>
  );
}

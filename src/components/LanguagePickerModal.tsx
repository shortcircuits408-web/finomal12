import { useEffect, useMemo, useState } from 'react';
import { Check, Globe, Search, X } from 'lucide-react';
import { ALL_INDIAN_LANGUAGES } from '../i18n/languages';
import type { TranslationStrings } from '../i18n/translations';
import type { Language } from '../shared/types';

interface LanguagePickerModalProps {
  isOpen: boolean;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  onClose: () => void;
  t: TranslationStrings;
  titleOverride?: string;
}

export function LanguagePickerModal({
  isOpen,
  language,
  onSelectLanguage,
  onClose,
  t,
  titleOverride,
}: LanguagePickerModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const popularLanguages = useMemo(
    () => ALL_INDIAN_LANGUAGES.filter((lang) => lang.isPopular),
    []
  );

  const officialLanguages = useMemo(
    () => ALL_INDIAN_LANGUAGES.filter((lang) => lang.isOfficialSchedule),
    []
  );

  const regionalLanguages = useMemo(
    () => ALL_INDIAN_LANGUAGES.filter((lang) => !lang.isOfficialSchedule),
    []
  );

  const filteredLanguages = useMemo(() => {
    if (!trimmed) return ALL_INDIAN_LANGUAGES;
    return ALL_INDIAN_LANGUAGES.filter(
      (lang) =>
        lang.nativeName.toLowerCase().includes(trimmed) ||
        lang.englishName.toLowerCase().includes(trimmed) ||
        lang.regionHint.toLowerCase().includes(trimmed) ||
        lang.scriptName.toLowerCase().includes(trimmed) ||
        lang.code.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!isOpen) return null;

  const handleChoose = (code: Language) => {
    onSelectLanguage(code);
    onClose();
  };

  const renderLanguageCard = (lang: (typeof ALL_INDIAN_LANGUAGES)[number]) => {
    const active = language === lang.code;
    return (
      <button
        key={lang.code}
        type="button"
        data-testid={`lang-option-${lang.code}`}
        onClick={() => handleChoose(lang.code)}
        aria-pressed={active}
        className={`min-h-[60px] px-3.5 py-2.5 rounded-xl border text-start flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          active
            ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/40 dark:border-blue-500 text-blue-900 dark:text-blue-100'
            : 'border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
        }`}
      >
        <div className="min-w-0">
          <span className="block text-sm font-semibold truncate">{lang.nativeName}</span>
          <span className="block text-xs text-slate-600 dark:text-slate-300 truncate">
            {lang.englishName}
          </span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {lang.scriptName} · {lang.regionHint}
          </span>
        </div>
        {active && (
          <Check
            className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0"
            aria-hidden="true"
          />
        )}
      </button>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-picker-title"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 md:px-6 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <div>
              <h2
                id="language-picker-title"
                className="text-lg font-semibold text-slate-900 dark:text-white"
              >
                {titleOverride ?? t.languagePickerTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {ALL_INDIAN_LANGUAGES.length} Indian languages · Feeds, alerts &amp; interface
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 md:px-6 pt-4 pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.languageSearchPlaceholder}
              aria-label={t.languageSearchPlaceholder}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 ps-10 pe-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        <div className="p-5 md:p-6 overflow-y-auto space-y-6">
          {!trimmed ? (
            <>
              <section aria-label={t.popularLanguagesLabel}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {t.popularLanguagesLabel}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {popularLanguages.map(renderLanguageCard)}
                </div>
              </section>

              <section aria-label={t.allLanguagesLabel}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Official Eighth Schedule &amp; English ({officialLanguages.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {officialLanguages.map(renderLanguageCard)}
                </div>
              </section>

              <section aria-label="Regional & State Languages Across India">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Regional &amp; State Languages Across India ({regionalLanguages.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {regionalLanguages.map(renderLanguageCard)}
                </div>
              </section>
            </>
          ) : filteredLanguages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredLanguages.map(renderLanguageCard)}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.noLanguagesFound}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

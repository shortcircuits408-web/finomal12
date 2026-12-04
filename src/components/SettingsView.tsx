import { Globe, Moon, ShieldCheck, Sun, Trash2 } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type TranslationStrings } from '../i18n/translations';
import type { Language, ThemeMode } from '../shared/types';

interface SettingsViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onClearHistory: () => void;
  historyCount: number;
  t: TranslationStrings;
}

export function SettingsView({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  onClearHistory,
  historyCount,
  t,
}: SettingsViewProps) {
  return (
    <section
      aria-labelledby="settings-heading"
      className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8 space-y-8"
    >
      <h1
        id="settings-heading"
        className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white"
      >
        {t.settingsTitle}
      </h1>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.languageLabel}
          </h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.languageSubtitle}</p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onChangeLanguage(lang.code)}
                aria-pressed={active}
                className={`min-h-[48px] px-4 py-3 rounded-xl border text-left transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/40 dark:border-blue-500 text-blue-900 dark:text-blue-100'
                    : 'border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="block text-sm font-semibold">{lang.nativeName}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t.themeLabel}</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            aria-pressed={theme === 'light'}
            className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-colors ${
              theme === 'light'
                ? 'border-blue-700 bg-blue-50 text-blue-900'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Sun className="w-4 h-4" aria-hidden="true" />
            <span>{t.themeLight}</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center gap-2.5 text-sm font-semibold transition-colors ${
              theme === 'dark'
                ? 'border-blue-500 bg-blue-950/50 text-blue-100'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Moon className="w-4 h-4" aria-hidden="true" />
            <span>{t.themeDark}</span>
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.privacyControlsTitle}
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.privacyPolicySummary}
        </p>
        <div className="pt-1 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {t.storedChecksLabel}: {historyCount}
          </span>
          <button
            type="button"
            onClick={onClearHistory}
            disabled={historyCount === 0}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 text-sm font-semibold inline-flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>{t.clearHistoryBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

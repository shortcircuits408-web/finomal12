import { ArrowRight, Building2, Cpu, Database, Lock, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { FeedsLanguageButton } from '../components/FeedsLanguageButton';
import { getEcosystemCopy } from '../i18n/ecosystemLocalization';
import { ALL_INDIAN_LANGUAGES } from '../i18n/languages';
import type { Language, ThemeMode } from '../shared/types';

interface EcosystemPortalProps {
  language: Language;
  theme: ThemeMode;
  onOpenLanguagePicker: () => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onEnterConsumer: () => void;
  onEnterBank: () => void;
  onEnterWorkspace: () => void;
}

export function EcosystemPortal({
  language,
  theme,
  onOpenLanguagePicker,
  onChangeTheme,
  onEnterConsumer,
  onEnterBank,
  onEnterWorkspace,
}: EcosystemPortalProps) {
  const eco = getEcosystemCopy(language);
  const langCount = String(ALL_INDIAN_LANGUAGES.length);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                FINOMAL
              </span>
              <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 ms-2">
                {eco.portal.appSubtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <FeedsLanguageButton
              language={language}
              onClick={onOpenLanguagePicker}
              prefixLabel={eco.feedsLanguagePrefix}
            />
            <button
              type="button"
              onClick={() => onChangeTheme(theme === 'dark' ? 'light' : 'dark')}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? eco.common.lightMode : eco.common.darkMode}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <section className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {eco.portal.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {eco.portal.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {eco.portal.subtitle.replace('{count}', langCount)}
          </p>
        </section>

        {/* Two Separate Application Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* App 1: Consumer */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Smartphone className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-300">
                  /consumer
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {eco.portal.consumerTitle}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {eco.portal.consumerDesc}
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li>• {eco.portal.consumerBullet1}</li>
                <li>• {eco.portal.consumerBullet2}</li>
                <li>• {eco.portal.consumerBullet3}</li>
                <li>• {eco.portal.consumerBullet4.replace('{count}', langCount)}</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onEnterConsumer}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{eco.portal.launchConsumer}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* App 2: Bank Intelligence */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-6 text-slate-100 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-indigo-950 flex items-center justify-center text-indigo-400">
                  <Building2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-semibold text-indigo-300">/bank</span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">{eco.portal.bankTitle}</h2>
                <p className="text-sm text-slate-300 mt-1">{eco.portal.bankDesc}</p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li>• {eco.portal.bankBullet1}</li>
                <li>• {eco.portal.bankBullet2}</li>
                <li>• {eco.portal.bankBullet3}</li>
                <li>• {eco.portal.bankBullet4.replace('{count}', langCount)}</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onEnterBank}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{eco.portal.launchBank}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Minimalist AI Data Workspace Entry Card */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div
            aria-hidden="true"
            className="h-2 w-full"
            style={{
              background:
                'linear-gradient(90deg, #F97316 0%, #EF4444 28%, #9333EA 66%, #2563EB 100%)',
            }}
          />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-600 dark:text-slate-300 uppercase">
                  FINOMAL WORKSPACE
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {eco.portal.workspaceTitle}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {eco.portal.workspaceDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0 hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{eco.portal.openWorkspace}</span>
            </button>
          </div>
        </section>

        {/* Shared Ecosystem Architecture Summary */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Cpu className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span>{eco.portal.pillar1Title}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {eco.portal.pillar1Desc}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Database className="w-4 h-4 text-indigo-600" aria-hidden="true" />
              <span>{eco.portal.pillar2Title}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {eco.portal.pillar2Desc}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Lock className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>{eco.portal.pillar3Title}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {eco.portal.pillar3Desc}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-5 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        {eco.portal.footer.replace('{count}', langCount)}
      </footer>
    </div>
  );
}

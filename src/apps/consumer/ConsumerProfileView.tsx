import { useState, type FormEvent } from 'react';
import { CheckCircle2, Globe, LogOut, Moon, Sun, User } from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { LANGUAGE_BY_CODE } from '../../i18n/languages';
import type { Language, ThemeMode } from '../../shared/types';
import type { ConsumerProfileDoc } from '../../lib/firebase';

interface ConsumerProfileViewProps {
  profile: ConsumerProfileDoc | null;
  language: Language;
  theme: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  onOpenLanguagePicker: () => void;
  onSaveProfile: (updates: {
    displayName: string;
    defaultUpiId?: string;
    consentShareFlaggedTx: boolean;
    preferredLanguage: Language;
  }) => Promise<void>;
  onSignOut: () => void;
}

export function ConsumerProfileView({
  profile,
  language,
  theme,
  onChangeTheme,
  onOpenLanguagePicker,
  onSaveProfile,
  onSignOut,
}: ConsumerProfileViewProps) {
  const [displayName, setDisplayName] = useState(profile?.displayName ?? 'FINOMAL User');
  const [defaultUpiId, setDefaultUpiId] = useState(profile?.defaultUpiId ?? '');
  const [consentShare, setConsentShare] = useState(profile?.consentShareFlaggedTx ?? false);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const eco = getEcosystemCopy(language);
  const langMeta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.en;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(null);
    try {
      await onSaveProfile({
        displayName: displayName.trim() || 'FINOMAL User',
        defaultUpiId: defaultUpiId.trim() || undefined,
        consentShareFlaggedTx: consentShare,
        preferredLanguage: language,
      });
      setSavedNotice(eco.consumerProfile.savedNotice);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {eco.consumerProfile.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
          {eco.consumerProfile.subtitle}
        </p>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <User className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {profile?.email ?? 'Authenticated Consumer'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              UID: {profile?.uid ?? 'local'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prof-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerProfile.displayNameLabel}
            </label>
            <input
              id="prof-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="prof-upi"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {eco.consumerProfile.defaultUpiLabel}
            </label>
            <input
              id="prof-upi"
              type="text"
              value={defaultUpiId}
              onChange={(e) => setDefaultUpiId(e.target.value)}
              placeholder="yourname@okaxis"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-white"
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
            {eco.consumerProfile.consentCheckboxText}
          </span>
        </label>

        {savedNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{savedNotice}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
        >
          {saving ? eco.common.saving : eco.consumerProfile.saveBtn}
        </button>
      </form>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          {eco.consumerProfile.accessibilityTitle}
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {eco.consumerProfile.languageHeading}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {eco.consumerProfile.activeLabel} {langMeta.nativeName} ({langMeta.englishName})
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLanguagePicker}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{eco.consumerProfile.changeLanguageBtn}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {eco.consumerProfile.themeHeading}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {eco.consumerProfile.themeDesc}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                theme === 'light'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              {eco.common.lightMode}
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                theme === 'dark'
                  ? 'border-blue-500 bg-blue-950/60 text-blue-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              {eco.common.darkMode}
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="min-h-[44px] px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
      >
        <LogOut className="w-4 h-4" aria-hidden="true" />
        <span>{eco.consumerProfile.signOutBtn}</span>
      </button>
    </div>
  );
}

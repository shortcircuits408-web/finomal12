import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { FeedsLanguageButton } from '../../components/FeedsLanguageButton';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { signInWithGoogle } from '../../lib/firebase';
import type { Language } from '../../shared/types';
import heroShieldImg from '../../assets/images/finomal_shield_hero_1796412899908.jpg';

interface ConsumerAuthScreenProps {
  language: Language;
  onOpenLanguagePicker: () => void;
  onBackToPortal: () => void;
}

export function ConsumerAuthScreen({
  language,
  onOpenLanguagePicker,
  onBackToPortal,
}: ConsumerAuthScreenProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eco = getEcosystemCopy(language);

  const handleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('auth/unauthorized-domain')) {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setError(
          `Domain "${host}" is not authorized in Firebase Auth. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else {
        setError(
          msg || 'Google Sign-In was cancelled or failed. Please try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-between px-4 py-6 sm:px-6">
      <div className="max-w-md w-full mx-auto flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToPortal}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{eco.common.backToPortal}</span>
        </button>

        <FeedsLanguageButton
          language={language}
          onClick={onOpenLanguagePicker}
          prefixLabel={eco.feedsLanguagePrefix}
        />
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="h-36 w-full relative overflow-hidden bg-slate-900">
          <img
            src={heroShieldImg}
            alt="FINOMAL Consumer UPI Safety Shield"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                {eco.auth.consumerTag}
              </p>
              <h1 className="text-lg font-bold text-white leading-tight">
                {eco.auth.consumerHeadline}
              </h1>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {eco.auth.consumerDesc}
          </p>

          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{eco.auth.consumerBullet1}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Smartphone className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{eco.auth.consumerBullet2}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{eco.auth.consumerBullet3}</span>
            </li>
          </ul>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={() => void handleSignIn()}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? eco.auth.signingIn : eco.auth.continueGoogle}</span>
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        {eco.auth.consumerFooter}
      </p>
    </div>
  );
}

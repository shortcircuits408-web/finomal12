import { useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { ArrowLeft, Building2, Lock, LogOut, ShieldAlert, ShieldCheck } from 'lucide-react';
import { FeedsLanguageButton } from '../../components/FeedsLanguageButton';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import { signInWithGoogle, signOutUser } from '../../lib/firebase';
import type { Language } from '../../shared/types';

interface BankAuthScreenProps {
  user: FirebaseUser | null;
  language: Language;
  accessDeniedReason?: string | null;
  onOpenLanguagePicker: () => void;
  onBackToPortal: () => void;
}

export function BankAuthScreen({
  user,
  language,
  accessDeniedReason,
  onOpenLanguagePicker,
  onBackToPortal,
}: BankAuthScreenProps) {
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
        setError(msg || 'Unable to sign in with Google.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between px-4 py-6 sm:px-8">
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToPortal}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{eco.common.backToPortal}</span>
        </button>
        <div className="flex items-center gap-3">
          <FeedsLanguageButton
            language={language}
            onClick={onOpenLanguagePicker}
            prefixLabel={eco.feedsLanguagePrefix}
          />
          <span className="hidden sm:inline text-xs font-mono text-slate-400">
            {eco.auth.rbacGateBadge}
          </span>
        </div>
      </div>

      <div className="max-w-lg w-full mx-auto my-8 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
            <Building2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {eco.auth.bankTag}
            </p>
            <h1 className="text-xl font-bold text-white">{eco.auth.bankHeadline}</h1>
          </div>
        </div>

        {user && accessDeniedReason ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-800/80 space-y-2">
              <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm">
                <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{eco.auth.roleRequiredTitle}</span>
              </div>
              <p className="text-xs text-rose-200 leading-relaxed">{accessDeniedReason}</p>
              <p className="text-xs font-mono text-rose-300/90 pt-1">
                {eco.auth.signedInAs}: {user.email}
              </p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{eco.auth.roleRequiredHelp}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>{eco.auth.signOutSwitch}</span>
              </button>
              <button
                type="button"
                onClick={onBackToPortal}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white cursor-pointer"
              >
                {eco.auth.openConsumerInstead}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <p className="text-sm text-slate-300 leading-relaxed">{eco.auth.bankDesc}</p>

            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <p className="font-semibold text-white">{eco.auth.roleAdmin}</p>
                <p className="text-slate-400 mt-0.5">{eco.auth.roleAdminDesc}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <p className="font-semibold text-white">{eco.auth.roleInvestigator}</p>
                <p className="text-slate-400 mt-0.5">{eco.auth.roleInvestigatorDesc}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <p className="font-semibold text-white">{eco.auth.roleAnalyst}</p>
                <p className="text-slate-400 mt-0.5">{eco.auth.roleAnalystDesc}</p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-200"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={() => void handleSignIn()}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? eco.auth.verifyingIdentity : eco.auth.signInBank}</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{eco.auth.auditNote}</span>
            </div>
          </div>
        )}
      </div>

      <p className="text-center text-xs text-slate-500">{eco.auth.bankFooter}</p>
    </div>
  );
}

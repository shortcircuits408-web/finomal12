import { useCallback, useEffect, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { BankApp } from './apps/bank/BankApp';
import { ConsumerApp } from './apps/consumer/ConsumerApp';
import { EcosystemPortal } from './apps/EcosystemPortal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinomalWorkspaceView } from './components/FinomalWorkspaceView';
import { LanguagePickerModal } from './components/LanguagePickerModal';
import { isSupportedLanguage, LANGUAGE_BY_CODE } from './i18n/languages';
import { TRANSLATIONS } from './i18n/translations';
import { subscribeToAuth, testFirestoreConnection } from './lib/firebase';
import type { Language, PortalMode, ThemeMode } from './shared/types';

function resolveRouteFromPath(pathname: string): PortalMode {
  const normalized = pathname.toLowerCase();
  if (normalized.startsWith('/consumer')) return 'consumer';
  if (normalized.startsWith('/bank')) return 'bank';
  if (normalized.startsWith('/workspace')) return 'workspace';
  return 'portal';
}

export default function App() {
  const [route, setRoute] = useState<PortalMode>(() =>
    resolveRouteFromPath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('finomal_language');
    return isSupportedLanguage(saved) ? saved : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('finomal_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [portalLangPickerOpen, setPortalLangPickerOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    void testFirestoreConnection();
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('finomal_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('finomal_language', language);
    const meta = LANGUAGE_BY_CODE[language] ?? LANGUAGE_BY_CODE.en;
    document.documentElement.lang = meta.bcp47;
    document.documentElement.dir = meta.dir;
  }, [language]);

  const navigateTo = useCallback((next: PortalMode) => {
    const nextPath =
      next === 'consumer'
        ? '/consumer'
        : next === 'bank'
          ? '/bank'
          : next === 'workspace'
            ? '/workspace'
            : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0 });
  }, []);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;

  return (
    <ErrorBoundary>
      {route === 'consumer' && (
        <ConsumerApp
          user={user}
          authLoading={authLoading}
          language={language}
          theme={theme}
          onChangeLanguage={setLanguage}
          onChangeTheme={setTheme}
          onBackToPortal={() => navigateTo('portal')}
        />
      )}

      {route === 'bank' && (
        <BankApp
          user={user}
          authLoading={authLoading}
          language={language}
          theme={theme}
          onChangeLanguage={setLanguage}
          onChangeTheme={setTheme}
          onBackToPortal={() => navigateTo('portal')}
        />
      )}

      {route === 'workspace' && (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
          <FinomalWorkspaceView
            scope="auto"
            language={language}
            requireAuth={Boolean(user)}
            onOpenLanguagePicker={() => setPortalLangPickerOpen(true)}
            onBackToPortal={() => navigateTo('portal')}
          />
        </div>
      )}

      {route === 'portal' && (
        <EcosystemPortal
          language={language}
          theme={theme}
          onOpenLanguagePicker={() => setPortalLangPickerOpen(true)}
          onChangeTheme={setTheme}
          onEnterConsumer={() => navigateTo('consumer')}
          onEnterBank={() => navigateTo('bank')}
          onEnterWorkspace={() => navigateTo('workspace')}
        />
      )}

      <LanguagePickerModal
        isOpen={portalLangPickerOpen}
        language={language}
        onSelectLanguage={setLanguage}
        onClose={() => setPortalLangPickerOpen(false)}
        t={t}
        titleOverride={t.languagePickerTitle}
      />
    </ErrorBoundary>
  );
}

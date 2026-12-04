import { QrCode, Shield } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';

export type ActiveTab = 'home' | 'history' | 'safety' | 'settings';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenScanner: () => void;
  t: TranslationStrings;
}

export function TopNav({ activeTab, onSelectTab, onOpenScanner, t }: TopNavProps) {
  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'home', label: t.navHome },
    { id: 'history', label: t.navHistory },
    { id: 'safety', label: t.navSafety },
    { id: 'settings', label: t.navSettings },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-blue-700 dark:bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {t.brandName}
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-400 font-semibold'
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenScanner}
            className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 min-h-[44px] rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.scanQrCta}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

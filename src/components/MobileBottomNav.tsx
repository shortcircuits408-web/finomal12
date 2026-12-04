import { BookOpen, Clock, Home, Settings } from 'lucide-react';
import type { TranslationStrings } from '../i18n/translations';
import type { ActiveTab } from './TopNav';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  t: TranslationStrings;
}

export function MobileBottomNav({ activeTab, onSelectTab, t }: MobileBottomNavProps) {
  const items: Array<{ id: ActiveTab; label: string; icon: typeof Home }> = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'history', label: t.navHistory, icon: Clock },
    { id: 'safety', label: t.navSafetyShort, icon: BookOpen },
    { id: 'settings', label: t.navSettings, icon: Settings },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800"
    >
      <div className="grid grid-cols-4 h-full">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-blue-700 dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="truncate max-w-[88px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';

interface NavItem {
  id: string;
  icon: string;
  labelKey: keyof typeof UI_STRINGS.nav;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', icon: '🏠', labelKey: 'dashboard' },
  { id: 'medicines', icon: '💊', labelKey: 'medicines' },
  { id: 'reminders', icon: '🔔', labelKey: 'reminders' },
  { id: 'family', icon: '👨‍👩‍👧', labelKey: 'family' },
];

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/70 safe-area-pb"
    >
      <div className="max-w-5xl mx-auto px-2 py-1 flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => onTabChange(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`
                nav-item flex-1 transition-all duration-200
                ${isActive ? 'nav-item-active' : ''}
              `}
            >
              <span className={`text-xl transition-transform duration-200 ${isActive ? 'scale-110' : 'scale-100'}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] font-semibold mt-0.5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                {t(UI_STRINGS.nav[item.labelKey])}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-emerald-400 mt-0.5 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import type { Language } from '../../types';

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी', flag: '🪷' },
];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/60">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="text-lg" role="img" aria-label="MediMitra logo">💚</span>
          </div>
          <div className="leading-none">
            <h1 className="text-lg font-extrabold text-white tracking-tight">
              {t(UI_STRINGS.appName)}
            </h1>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
              {t(UI_STRINGS.tagline)}
            </p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-slate-800/70 border border-slate-700/50 rounded-xl p-1">
          {LANGUAGES.map(({ code, label, flag }) => (
            <button
              key={code}
              id={`lang-btn-${code}`}
              onClick={() => setLanguage(code)}
              aria-pressed={language === code}
              title={`Switch to ${label}`}
              className={`
                flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold
                transition-all duration-200 select-none
                ${language === code
                  ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/60'
                }
              `}
            >
              <span>{flag}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

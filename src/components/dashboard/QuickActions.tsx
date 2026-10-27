import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import type { QuickAction } from '../../types';
import { QUICK_ACTIONS } from '../../data/sampleData';

export default function QuickActions() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="quick-actions-heading">
      <h2 id="quick-actions-heading" className="section-title mb-3">
        {t(UI_STRINGS.sections.quickActions)}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {QUICK_ACTIONS.map((action: QuickAction, idx) => (
          <QuickActionCard key={action.id} action={action} index={idx} />
        ))}
      </div>
    </section>
  );
}

function QuickActionCard({ action, index }: { action: QuickAction; index: number }) {
  const { t } = useLanguage();
  const staggerClass = `stagger-${Math.min(index + 1, 4)}`;

  return (
    <button
      id={`quick-action-${action.id}`}
      disabled={action.isComingSoon}
      aria-label={`${t(action.title)}${action.isComingSoon ? ' — Coming Soon' : ''}`}
      className={`
        glass-card p-4 text-left group relative overflow-hidden
        transition-all duration-300 animate-slide-up ${staggerClass}
        ${action.isComingSoon
          ? 'cursor-not-allowed opacity-80'
          : 'hover:scale-[1.02] hover:border-slate-500/60 active:scale-95 cursor-pointer'
        }
      `}
    >
      {/* Gradient glow background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}
        aria-hidden="true"
      />

      {/* Icon */}
      <div className={`
        w-11 h-11 rounded-xl bg-gradient-to-br ${action.gradient} 
        flex items-center justify-center mb-3 shadow-lg text-xl
        transition-transform duration-200 group-hover:scale-110
      `}>
        {action.icon}
      </div>

      {/* Text */}
      <p className="text-sm font-bold text-white leading-tight mb-1">
        {t(action.title)}
      </p>
      <p className="text-xs text-slate-400 leading-snug line-clamp-2">
        {t(action.description)}
      </p>

      {/* Coming Soon badge */}
      {action.isComingSoon && (
        <span className="absolute top-2.5 right-2.5 text-[9px] font-bold uppercase tracking-wider
                         bg-slate-700/80 text-slate-400 px-1.5 py-0.5 rounded-md border border-slate-600/50">
          {t(UI_STRINGS.labels.comingSoon)}
        </span>
      )}
    </button>
  );
}

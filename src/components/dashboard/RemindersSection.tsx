import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import type { Reminder } from '../../types';
import { SAMPLE_REMINDERS } from '../../data/sampleData';

const STATUS_STYLES = {
  upcoming: {
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    dot: 'bg-amber-400 animate-pulse',
    card: 'border-l-amber-400',
  },
  taken: {
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    card: 'border-l-emerald-400',
  },
  missed: {
    badge: 'bg-red-500/20 text-red-300 border-red-500/30',
    dot: 'bg-red-400',
    card: 'border-l-red-400',
  },
};

export default function RemindersSection() {
  const { t } = useLanguage();
  const upcomingCount = SAMPLE_REMINDERS.filter((r) => r.status === 'upcoming').length;

  return (
    <section aria-labelledby="reminders-heading">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 id="reminders-heading" className="section-title">
            {t(UI_STRINGS.sections.upcomingReminders)}
          </h2>
          {upcomingCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-amber-500 text-[10px] font-bold text-white
                             flex items-center justify-center animate-pulse-slow">
              {upcomingCount}
            </span>
          )}
        </div>
        <span className="text-xs text-slate-500 font-medium">Oct 27, 2026</span>
      </div>

      <div className="space-y-2.5">
        {SAMPLE_REMINDERS.map((reminder, idx) => (
          <ReminderCard key={reminder.id} reminder={reminder} index={idx} />
        ))}
      </div>
    </section>
  );
}

function ReminderCard({ reminder, index }: { reminder: Reminder; index: number }) {
  const { t } = useLanguage();
  const styles = STATUS_STYLES[reminder.status];
  const staggerClass = `stagger-${Math.min(index + 1, 4)}`;

  return (
    <div
      id={`reminder-${reminder.id}`}
      className={`
        glass-card px-4 py-3 flex items-center gap-3
        border-l-4 ${styles.card}
        animate-slide-up ${staggerClass}
        transition-all duration-200 hover:bg-slate-700/40
      `}
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-slate-700/60 flex items-center justify-center text-xl flex-shrink-0">
        {reminder.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{reminder.medicineName}</p>
        <p className="text-xs text-slate-400 mt-0.5 truncate">
          {reminder.dosage} &nbsp;·&nbsp; {reminder.memberName}
        </p>
      </div>

      {/* Right: time + status */}
      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
        <span className="text-sm font-bold text-slate-200">{reminder.time}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${styles.badge}`}>
          {t(UI_STRINGS.status[reminder.status])}
        </span>
      </div>
    </div>
  );
}

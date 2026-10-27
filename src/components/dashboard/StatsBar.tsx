import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import { SAMPLE_MEDICINES, SAMPLE_REMINDERS, SAMPLE_FAMILY_MEMBERS } from '../../data/sampleData';

export default function StatsBar() {
  const { t } = useLanguage();
  const upcoming = SAMPLE_REMINDERS.filter(r => r.status === 'upcoming').length;
  const taken = SAMPLE_REMINDERS.filter(r => r.status === 'taken').length;
  const lowStock = SAMPLE_MEDICINES.filter(m => m.pillsRemaining <= 7).length;

  const stats = [
    {
      id: 'stat-family',
      value: SAMPLE_FAMILY_MEMBERS.length,
      label: { en: 'Members', hi: 'सदस्य', mr: 'सदस्य' },
      icon: '👨‍👩‍👧',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      id: 'stat-medicines',
      value: SAMPLE_MEDICINES.length,
      label: { en: 'Medicines', hi: 'दवाइयाँ', mr: 'औषधे' },
      icon: '💊',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      id: 'stat-upcoming',
      value: upcoming,
      label: t(UI_STRINGS.status.upcoming),
      icon: '🔔',
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
      isRaw: true,
    },
    {
      id: 'stat-taken',
      value: taken,
      label: { en: 'Taken Today', hi: 'आज ली', mr: 'आज घेतली' },
      icon: '✅',
      color: 'text-teal-400',
      bg: 'bg-teal-500/10 border-teal-500/20',
    },
    {
      id: 'stat-lowstock',
      value: lowStock,
      label: { en: 'Low Stock', hi: 'कम स्टॉक', mr: 'कमी साठा' },
      icon: '⚠️',
      color: 'text-red-400',
      bg: 'bg-red-500/10 border-red-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-5 gap-2" role="region" aria-label="Today's summary statistics">
      {stats.map((stat) => (
        <div
          key={stat.id}
          id={stat.id}
          className={`glass-card border flex flex-col items-center justify-center py-3 px-1 text-center ${stat.bg}`}
        >
          <span className="text-base mb-1" aria-hidden="true">{stat.icon}</span>
          <span className={`text-xl font-extrabold leading-none ${stat.color}`}>{stat.value}</span>
          <span className="text-[9px] text-slate-400 mt-1 leading-tight font-medium">
            {'isRaw' in stat ? stat.label as string : t(stat.label as Record<string, string>)}
          </span>
        </div>
      ))}
    </div>
  );
}

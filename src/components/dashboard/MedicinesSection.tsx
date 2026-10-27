import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import type { Medicine } from '../../types';
import { SAMPLE_MEDICINES } from '../../data/sampleData';

const COLOR_MAP: Record<string, { accent: string; bg: string; progress: string }> = {
  blue: {
    accent: 'text-blue-400',
    bg: 'bg-blue-500/15 border-blue-500/20',
    progress: 'bg-blue-400',
  },
  indigo: {
    accent: 'text-indigo-400',
    bg: 'bg-indigo-500/15 border-indigo-500/20',
    progress: 'bg-indigo-400',
  },
  rose: {
    accent: 'text-rose-400',
    bg: 'bg-rose-500/15 border-rose-500/20',
    progress: 'bg-rose-400',
  },
  amber: {
    accent: 'text-amber-400',
    bg: 'bg-amber-500/15 border-amber-500/20',
    progress: 'bg-amber-400',
  },
  emerald: {
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/15 border-emerald-500/20',
    progress: 'bg-emerald-400',
  },
};

export default function MedicinesSection() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="medicines-heading">
      <div className="flex items-center justify-between mb-3">
        <h2 id="medicines-heading" className="section-title">
          {t(UI_STRINGS.sections.myMedicines)}
        </h2>
        <span className="pill-tag">{SAMPLE_MEDICINES.length} medicines</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SAMPLE_MEDICINES.map((medicine, idx) => (
          <MedicineCard key={medicine.id} medicine={medicine} index={idx} />
        ))}
      </div>
    </section>
  );
}

function MedicineCard({ medicine, index }: { medicine: Medicine; index: number }) {
  const { t } = useLanguage();
  const colors = COLOR_MAP[medicine.color] ?? COLOR_MAP.blue;
  const fillPercent = Math.round((medicine.pillsRemaining / medicine.totalPills) * 100);
  const isLow = medicine.pillsRemaining <= 7;
  const staggerClass = `stagger-${Math.min(index + 1, 4)}`;

  return (
    <div
      id={`medicine-${medicine.id}`}
      className={`
        glass-card p-4 animate-slide-up ${staggerClass}
        transition-all duration-200 hover:bg-slate-700/40 hover:scale-[1.01]
      `}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-xl flex-shrink-0 ${colors.bg}`}>
          {medicine.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white leading-tight">{medicine.name}</p>
          <p className="text-[11px] text-slate-400 mt-0.5 truncate">{medicine.genericName}</p>
        </div>
        {isLow && (
          <span className="text-[9px] font-bold uppercase tracking-wide bg-red-500/20 text-red-400
                           border border-red-500/30 px-1.5 py-0.5 rounded-md flex-shrink-0 animate-pulse">
            Low
          </span>
        )}
      </div>

      {/* Purpose (translated) */}
      <div className={`rounded-lg px-3 py-2 mb-3 border ${colors.bg}`}>
        <p className={`text-xs font-medium leading-snug ${colors.accent}`}>
          {t(medicine.purpose)}
        </p>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-3 text-[11px]">
        <div>
          <span className="text-slate-500">{t(UI_STRINGS.labels.for)}</span>{' '}
          <span className="text-slate-300 font-medium">{medicine.prescribedFor}</span>
        </div>
        <div className="truncate">
          <span className="text-slate-500">{t(UI_STRINGS.labels.prescribedBy)}</span>{' '}
          <span className="text-slate-300 font-medium truncate">{medicine.prescribedBy.replace('Dr. ', '')}</span>
        </div>
        <div className="col-span-2 text-slate-400">{medicine.frequency}</div>
      </div>

      {/* Pills remaining */}
      <div>
        <div className="flex items-center justify-between mb-1.5 text-[11px]">
          <span className="text-slate-400">
            <span className={`font-bold text-sm ${colors.accent}`}>{medicine.pillsRemaining}</span>
            {' '}{t(UI_STRINGS.labels.pills)}
          </span>
          <span className="text-slate-500">{fillPercent}%</span>
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${colors.progress}`}
            style={{ width: `${fillPercent}%` }}
            role="progressbar"
            aria-valuenow={fillPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {medicine.tags.map((tag) => (
          <span key={tag} className="pill-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

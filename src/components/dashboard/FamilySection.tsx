import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';
import type { FamilyMember } from '../../types';
import { SAMPLE_FAMILY_MEMBERS } from '../../data/sampleData';

export default function FamilySection() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="family-heading">
      <div className="flex items-center justify-between mb-3">
        <h2 id="family-heading" className="section-title">
          {t(UI_STRINGS.sections.familyProfiles)}
        </h2>
        <span className="pill-tag">{SAMPLE_FAMILY_MEMBERS.length} members</span>
      </div>

      <div className="space-y-3">
        {SAMPLE_FAMILY_MEMBERS.map((member, idx) => (
          <FamilyCard key={member.id} member={member} index={idx} />
        ))}
      </div>
    </section>
  );
}

function FamilyCard({ member, index }: { member: FamilyMember; index: number }) {
  const staggerClass = `stagger-${Math.min(index + 1, 4)}`;

  return (
    <div
      id={`family-${member.id}`}
      className={`
        glass-card px-4 py-3.5 flex items-center gap-4
        animate-slide-up ${staggerClass}
        transition-all duration-200 hover:bg-slate-700/40 hover:scale-[1.01]
      `}
    >
      {/* Avatar */}
      <div
        className={`
          w-12 h-12 rounded-2xl bg-gradient-to-br ${member.avatarColor}
          flex items-center justify-center flex-shrink-0
          text-white font-bold text-sm shadow-lg
        `}
        aria-hidden="true"
      >
        {member.avatarInitials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-white">{member.name}</p>
        <p className="text-xs text-slate-400 mt-0.5">
          {member.relation} &nbsp;·&nbsp; Age {member.age}
        </p>
      </div>

      {/* Medicine count */}
      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-extrabold text-emerald-400">{member.medicineCount}</span>
          <span className="text-xs text-slate-500">medicines</span>
        </div>
        <span className="text-[9px] font-bold uppercase tracking-wide
                         bg-slate-700/60 text-slate-400 px-2 py-0.5 rounded-md">
          View Profile →
        </span>
      </div>
    </div>
  );
}

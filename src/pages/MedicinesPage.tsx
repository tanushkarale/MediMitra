import MedicinesSection from '../components/dashboard/MedicinesSection';
import SampleDataBanner from '../components/common/SampleDataBanner';
import { useLanguage, UI_STRINGS } from '../context/LanguageContext';

export default function MedicinesPage() {
  const { t } = useLanguage();
  return (
    <main id="medicines-page" className="max-w-5xl mx-auto px-4 pt-4 pb-28 space-y-5 animate-fade-in">
      <SampleDataBanner />
      <div className="glass-card-elevated p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xl">
          💊
        </div>
        <div>
          <h2 className="text-base font-bold text-white">{t(UI_STRINGS.nav.medicines)}</h2>
          <p className="text-xs text-slate-400 mt-0.5">All prescriptions in one place</p>
        </div>
      </div>
      <MedicinesSection />
    </main>
  );
}

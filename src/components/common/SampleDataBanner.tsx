import { useLanguage, UI_STRINGS } from '../../context/LanguageContext';

export default function SampleDataBanner() {
  const { t } = useLanguage();

  return (
    <div
      role="note"
      aria-label="Sample data disclaimer"
      className="flex items-center gap-2.5 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3.5 py-2.5 text-xs text-amber-300"
    >
      <span className="text-base flex-shrink-0" aria-hidden="true">⚠️</span>
      <p className="leading-snug font-medium">
        {t(UI_STRINGS.labels.sampleData)}
      </p>
    </div>
  );
}

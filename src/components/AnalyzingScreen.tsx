import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { UI_TEXT } from '../lib/translations';

export function AnalyzingScreen() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStageIndex((prev) =>
        prev < t.analyzingStages.length - 1 ? prev + 1 : prev
      );
    }, 450);
    return () => window.clearInterval(interval);
  }, [t.analyzingStages.length]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-brand-400/30" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg">
          <Sparkles className="h-8 w-8 animate-pulse" />
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-slate-900">
        {t.analyzingTitle}
      </h2>
      <p className="mt-2 min-h-[1.5rem] text-sm font-medium text-brand-600 transition-opacity duration-300">
        {t.analyzingStages[stageIndex]}
      </p>

      <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-brand-600 transition-all duration-500 ease-out"
          style={{ width: `${((stageIndex + 1) / t.analyzingStages.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

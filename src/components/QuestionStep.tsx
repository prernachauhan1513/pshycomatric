import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Keyboard } from 'lucide-react';
import { LIKERT_OPTIONS, TRAIT_META } from '../data/questions';
import { useLanguage } from '../lib/i18n';
import { UI_TEXT } from '../lib/translations';
import { Question } from '../types/assessment';

interface QuestionStepProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedValue: number | undefined;
  onSelect: (value: number) => void;
  onBack: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuestionStep({
  question,
  currentIndex,
  totalQuestions,
  selectedValue,
  onSelect,
  onBack,
  onNext,
  isFirst,
  isLast,
}: QuestionStepProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const progressPct = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const traitMeta = TRAIT_META[question.trait];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        onSelect(Number(e.key));
        return;
      }

      if ((e.key === 'Enter' || e.key === 'ArrowRight') && selectedValue !== undefined) {
        e.preventDefault();
        onNext();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelect, onNext, onBack, selectedValue]);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>
            {t.questionOf(currentIndex + 1, totalQuestions)}
          </span>
          <span className="text-brand-600">{t.percentComplete(progressPct)}</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-brand-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: traitMeta.color }}
            />
            {lang === 'hi' ? question.contextHi : question.context}
          </span>
          <span className="text-xs font-medium text-slate-400">
            {lang === 'hi' ? traitMeta.nameHi : traitMeta.name} {t.dimensionSuffix}
          </span>
        </div>

        <h2 className="font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl" data-testid="question-text">
          {lang === 'hi' ? question.textHi : question.text}
        </h2>

        {/* 5-point Likert Scale */}
        <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Agreement scale">
          {LIKERT_OPTIONS.map((option) => {
            const isSelected = selectedValue === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                data-testid={`likert-option-${option.value}`}
                onClick={() => onSelect(option.value)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {option.short}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-brand-700' : 'text-slate-700'
                    }`}
                  >
                    {lang === 'hi' ? option.labelHi : option.label}
                  </span>
                </div>

                {isSelected && (
                  <CheckCircle2 className="h-5 w-5 text-brand-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={onBack}
            data-testid="question-back-btn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            {isFirst ? t.profile : t.back}
          </button>

          <button
            type="button"
            disabled={selectedValue === undefined}
            onClick={onNext}
            data-testid="question-next-btn"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isLast ? t.generateReport : t.next}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <Keyboard className="h-3.5 w-3.5" />
          <span>{t.keyboardTip}</span>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight, BookOpen, GraduationCap, RotateCcw, Sparkles, User } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { UI_TEXT } from '../lib/translations';
import { Class12Stream, ClassLevel, StudentProfile } from '../types/assessment';

interface ProfileStepProps {
  profile: StudentProfile;
  onChange: (profile: StudentProfile) => void;
  onStart: () => void;
  hasSavedDraft?: boolean;
  savedQuestionCount?: number;
  onResumeDraft?: () => void;
  onResetDraft?: () => void;
}

const STREAMS: Array<{ id: Class12Stream; label: string; labelHi: string; desc: string; descHi: string }> = [
  { id: 'PCM', label: 'PCM', labelHi: 'PCM', desc: 'Physics, Chemistry, Maths', descHi: 'भौतिकी, रसायन, गणित' },
  { id: 'PCB', label: 'PCB', labelHi: 'PCB', desc: 'Physics, Chemistry, Biology', descHi: 'भौतिकी, रसायन, जीव विज्ञान' },
  { id: 'Commerce', label: 'Commerce', labelHi: 'कॉमर्स', desc: 'Accounts, Business, Economics', descHi: 'लेखाशास्त्र, व्यवसाय, अर्थशास्त्र' },
  { id: 'Humanities', label: 'Humanities', labelHi: 'ह्यूमैनिटीज़', desc: 'Arts, Social Sciences, Policy', descHi: 'कला, सामाजिक विज्ञान, नीति' },
];

export function ProfileStep({
  profile,
  onChange,
  onStart,
  hasSavedDraft = false,
  savedQuestionCount = 0,
  onResumeDraft,
  onResetDraft,
}: ProfileStepProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const canStart = profile.classLevel === 10 || (profile.classLevel === 12 && profile.currentStream !== null);

  const selectClass = (classLevel: ClassLevel) => {
    onChange({
      ...profile,
      classLevel,
      currentStream: classLevel === 10 ? null : profile.currentStream ?? 'PCM',
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
          <Sparkles className="h-3.5 w-3.5" />
          {t.badgeProfile}
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {t.heroTitle}
        </h1>
        <p className="mt-3 text-base text-slate-600">
          {t.heroSubtitle}
        </p>
      </div>

      {hasSavedDraft && savedQuestionCount > 0 && onResumeDraft && onResetDraft && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {t.draftFound(savedQuestionCount)}
            </p>
            <p className="text-xs text-slate-600">
              {t.draftSub}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.reset}
            </button>
            <button
              type="button"
              onClick={onResumeDraft}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              {t.resume}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-6">
          {/* Student Name */}
          <div>
            <label htmlFor="student-name" className="block text-sm font-semibold text-slate-800">
              {t.yourName} <span className="font-normal text-slate-400">{t.optional}</span>
            </label>
            <div className="relative mt-2">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="student-name"
                type="text"
                value={profile.studentName}
                onChange={(e) => onChange({ ...profile, studentName: e.target.value })}
                placeholder={t.namePlaceholder}
                maxLength={60}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          </div>

          {/* Class Level */}
          <div>
            <span className="block text-sm font-semibold text-slate-800">
              {t.currentClass}
            </span>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => selectClass(10)}
                data-testid="class-10-btn"
                className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  profile.classLevel === 10
                    ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    profile.classLevel === 10 ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-slate-900">{t.class10}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {t.class10Desc}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => selectClass(12)}
                data-testid="class-12-btn"
                className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  profile.classLevel === 12
                    ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    profile.classLevel === 12 ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-slate-900">{t.class12}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {t.class12Desc}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Conditional Stream Selector for Class 12 */}
          {profile.classLevel === 12 && (
            <div>
              <span className="block text-sm font-semibold text-slate-800">
                {t.currentStream}
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {STREAMS.map((stream) => {
                  const selected = profile.currentStream === stream.id;
                  return (
                    <button
                      key={stream.id}
                      type="button"
                      data-testid={`stream-${stream.id.toLowerCase()}-btn`}
                      onClick={() => onChange({ ...profile, currentStream: stream.id })}
                      className={`rounded-xl border px-3 py-3 text-left transition-all ${
                        selected
                          ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-600/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <p className="font-display text-sm font-bold text-slate-900">
                        {lang === 'hi' ? stream.labelHi : stream.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                        {lang === 'hi' ? stream.descHi : stream.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              disabled={!canStart}
              onClick={onStart}
              data-testid="start-assessment-btn"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t.startAssessment}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

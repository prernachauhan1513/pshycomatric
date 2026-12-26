import { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  GraduationCap,
  Printer,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TRAIT_META } from '../data/questions';
import { useLanguage } from '../lib/i18n';
import { getPersona, getSortedTraits } from '../lib/scoring';
import { getPersonaHi, ROADMAP_HI, STREAM_HI, trHi } from '../lib/scoringHi';
import { UI_TEXT } from '../lib/translations';
import { PsychometricReport } from '../types/assessment';

interface ReportViewProps {
  report: PsychometricReport;
  onRetake: () => void;
}

export function ReportView({ report, onRetake }: ReportViewProps) {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  const sortedTraits = getSortedTraits(report.trait_scores);
  const personaSummaryEn =
    report.persona_summary || getPersona(report.top_traits).summary;
  const personaHi = getPersonaHi(report.top_traits);

  const displayPersonaTitle = lang === 'hi' ? personaHi.title : report.persona_title;
  const displayPersonaSummary = lang === 'hi' ? personaHi.summary : personaSummaryEn;

  const radarData = (['R', 'I', 'A', 'S', 'E', 'C'] as const).map((key) => ({
    trait: lang === 'hi' ? TRAIT_META[key].nameHi.split(' ')[0] : TRAIT_META[key].name,
    short: key,
    score: report.trait_scores[key],
    fullMark: 100,
  }));

  const barData = sortedTraits.map(({ key, score }) => ({
    name: lang === 'hi' ? TRAIT_META[key].nameHi.split(' ')[0] : TRAIT_META[key].name,
    score,
    label: `${score}%`,
    color: TRAIT_META[key].color,
  }));

  const shareUrl = `${window.location.origin}/report/${report.share_slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your shareable report link:', shareUrl);
    }
  };

  const formattedDate = new Date(report.created_at).toLocaleDateString(
    lang === 'hi' ? 'hi-IN' : 'en-IN',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      {/* Top Action Bar */}
      <div className="no-print flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
            {t.reportId}: {report.share_slug}
          </span>
          <span>
            {t.generated} {formattedDate}
          </span>
          {report.storage_source === 'local' && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
              {t.savedLocally}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            data-testid="copy-share-link-btn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                {t.copiedLink}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.shareLink}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            data-testid="print-report-btn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.printPdf}
          </button>

          <button
            type="button"
            onClick={onRetake}
            data-testid="retake-test-btn"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.retakeTest}
          </button>
        </div>
      </div>

      {/* Hero Persona Card */}
      <section className="print-shadow-none print-break-inside-avoid overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-700 p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {lang === 'hi' ? `कक्षा ${report.class_level}` : `Class ${report.class_level}`}
                {report.current_stream ? ` · ${report.current_stream}` : ` · ${t.streamFinder}`}
              </span>
              {report.student_name && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                  {t.preparedFor(report.student_name)}
                </span>
              )}
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-brand-100">
              {t.primaryPersona}
            </p>
            <h1
              className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl"
              data-testid="persona-title"
            >
              {displayPersonaTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {displayPersonaSummary}
            </p>
          </div>

          <div className="flex shrink-0 flex-row gap-3 md:flex-col">
            {report.top_traits.map((traitKey, idx) => {
              const meta = TRAIT_META[traitKey];
              return (
                <div
                  key={traitKey}
                  className="flex-1 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm md:min-w-[190px]"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-300">
                    {t.dominantTrait(idx + 1)}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <span className="font-display text-base font-bold text-white">
                      {lang === 'hi' ? meta.nameHi.split(' ')[0] : meta.name}
                    </span>
                    <span className="font-display text-lg font-bold text-amber-300">
                      {report.trait_scores[traitKey]}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Charts Section: Radar + Sorted Horizontal Bar */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {t.radarTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.radarSub}
            </p>
          </div>
          <div className="h-72 w-full" data-testid="radar-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="trait"
                  tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                />
                <Radar
                  name={t.scoreLabel}
                  dataKey="score"
                  stroke="#2b50e0"
                  fill="#3b66f5"
                  fillOpacity={0.28}
                  strokeWidth={2.5}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, t.scoreLabel]}
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {t.barTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.barSub}
            </p>
          </div>
          <div className="h-72 w-full" data-testid="bar-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                layout="vertical"
                margin={{ top: 4, right: 42, left: 12, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={95}
                  tick={{ fill: '#1e293b', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, t.scoreLabel]}
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={22}>
                  {barData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="label"
                    position="right"
                    style={{ fill: '#334155', fontSize: 12, fontWeight: 700 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Class 10 Specific Report */}
      {report.recommendations.kind === 'class10' && (
        <>
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.class10StreamsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {report.recommendations.topStreams.map((stream, index) => {
                const hiStream = lang === 'hi' ? STREAM_HI[stream.name] : undefined;
                return (
                  <div
                    key={stream.name}
                    className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-700">
                          {t.bestFit(index + 1)}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                          {hiStream ? hiStream.name : stream.name}
                        </h3>
                      </div>
                      <div className="rounded-2xl bg-slate-900 px-3.5 py-2 text-center text-white">
                        <span className="font-display text-xl font-bold">
                          {stream.matchPercent}%
                        </span>
                        <p className="text-[10px] uppercase tracking-wider text-slate-300">
                          {t.matchLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-2 text-xs font-semibold text-brand-700">
                      {hiStream ? hiStream.tagline : stream.tagline}
                    </p>
                    <p className="mt-3 text-sm text-slate-600">
                      {hiStream ? hiStream.whyItFits : stream.whyItFits}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {t.subjectFitTitle}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {(hiStream ? hiStream.subjectFit : stream.subjectFit).map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.roadmapTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(lang === 'hi' ? ROADMAP_HI : report.recommendations.roadmap).map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    {step.phase}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {step.actions.map((action) => (
                      <li
                        key={action}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Class 12 Specific Report */}
      {report.recommendations.kind === 'class12' && (
        <>
          {/* Top 4 Degrees */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.class12DegreesTitle(report.current_stream ?? 'PCM')}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {report.recommendations.topDegrees.map((deg) => (
                <div
                  key={deg.title}
                  className="print-shadow-none print-break-inside-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                        {deg.duration}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                        {lang === 'hi' ? trHi(deg.title) : deg.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-xl bg-brand-50 px-2.5 py-1 font-display text-sm font-bold text-brand-700">
                      {t.matchBadge(deg.matchPercent)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {lang === 'hi' ? trHi(deg.focus) : deg.focus}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Top 6 Job Roles */}
          <section className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {t.class12RolesTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {report.recommendations.topRoles.map((role) => (
                <div
                  key={role.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">
                        {lang === 'hi' ? trHi(role.title) : role.title}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500">
                        {role.domain}
                      </p>
                    </div>
                    <span className="font-display text-sm font-bold text-brand-600">
                      {role.matchPercent}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-brand-600"
                      style={{ width: `${role.matchPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3 Entrance Exams + 2 Starter Skills */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-brand-600" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.class12ExamsTitle}
                </h2>
              </div>
              <div className="space-y-3">
                {report.recommendations.entranceExams.map((exam) => (
                  <div
                    key={exam.name}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">
                        {exam.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{exam.target}</p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                      {exam.timing}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="print-shadow-none print-break-inside-avoid rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.class12SkillsTitle}
                </h2>
              </div>
              <div className="space-y-3">
                {report.recommendations.starterSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-brand-600" />
                      <p className="font-display text-sm font-bold text-slate-900">
                        {lang === 'hi' ? trHi(skill.name) : skill.name}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {lang === 'hi' ? trHi(skill.why) : skill.why}
                    </p>
                    <p className="mt-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 ring-1 ring-slate-200/80">
                      <span className="font-bold text-brand-700">{t.firstStepLabel}</span>{' '}
                      {lang === 'hi' ? trHi(skill.firstStep) : skill.firstStep}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

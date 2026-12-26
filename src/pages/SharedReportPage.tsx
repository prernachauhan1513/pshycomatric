import { useEffect, useState } from 'react';
import { ArrowLeft, FileWarning } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ReportView } from '../components/ReportView';
import { clearDraft } from '../lib/draft';
import { useLanguage } from '../lib/i18n';
import { fetchReportByIdOrSlug } from '../lib/supabase';
import { UI_TEXT } from '../lib/translations';
import { PsychometricReport } from '../types/assessment';

export function SharedReportPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  const stateReport = (location.state as { report?: PsychometricReport } | null)?.report;
  const [report, setReport] = useState<PsychometricReport | null>(stateReport ?? null);
  const [loading, setLoading] = useState<boolean>(!stateReport);

  useEffect(() => {
    if (stateReport && stateReport.share_slug === id) {
      setReport(stateReport);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    if (!id) {
      setLoading(false);
      return;
    }

    fetchReportByIdOrSlug(id).then((found) => {
      if (!cancelled) {
        setReport(found);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [id, stateReport]);

  const handleRetake = () => {
    clearDraft();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar offlineOverride={report?.storage_source === 'local'} />
      <main className="px-4 py-8 sm:px-6">
        {loading && (
          <div className="mx-auto max-w-2xl py-24 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
            <p className="mt-4 text-sm font-medium text-slate-600">
              {t.loadingReport}
            </p>
          </div>
        )}

        {!loading && !report && (
          <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <FileWarning className="h-6 w-6" />
            </div>
            <h1 className="font-display text-xl font-bold text-slate-900">
              {t.reportNotFound}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {t.reportNotFoundDesc(id ?? '')}
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.takeNewAssessment}
            </Link>
          </div>
        )}

        {!loading && report && (
          <ReportView report={report} onRetake={handleRetake} />
        )}
      </main>
    </div>
  );
}

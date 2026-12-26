import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { PsychometricReport } from '../types/assessment';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    !supabaseUrl.includes('your-project-ref')
);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return client;
}

const LOCAL_REPORTS_KEY = 'pathfinder_reports_v1';

function readLocalReports(): Record<string, PsychometricReport> {
  try {
    const raw = localStorage.getItem(LOCAL_REPORTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, PsychometricReport>;
  } catch {
    return {};
  }
}

function writeLocalReport(report: PsychometricReport): void {
  try {
    const all = readLocalReports();
    all[report.share_slug] = report;
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function generateShareSlug(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let slug = 'pf-';
  for (let i = 0; i < 8; i += 1) {
    slug += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return slug;
}

export async function saveReport(
  report: PsychometricReport
): Promise<{ report: PsychometricReport; savedToCloud: boolean }> {
  // Always persist locally as immediate cache / offline fallback
  writeLocalReport({ ...report, storage_source: 'local' });

  const supabase = getSupabaseClient();
  if (!supabase) {
    return { report: { ...report, storage_source: 'local' }, savedToCloud: false };
  }

  try {
    const { data, error } = await supabase
      .from('psychometric_reports')
      .insert({
        share_slug: report.share_slug,
        student_name: report.student_name,
        class_level: report.class_level,
        current_stream: report.current_stream,
        answers: report.answers,
        trait_scores: report.trait_scores,
        top_traits: report.top_traits,
        persona_title: report.persona_title,
        recommendations: report.recommendations,
      })
      .select('id, share_slug, created_at')
      .single();

    if (error || !data) {
      return { report: { ...report, storage_source: 'local' }, savedToCloud: false };
    }

    const cloudReport: PsychometricReport = {
      ...report,
      id: data.id,
      share_slug: data.share_slug,
      created_at: data.created_at,
      storage_source: 'supabase',
    };
    writeLocalReport(cloudReport);
    return { report: cloudReport, savedToCloud: true };
  } catch {
    return { report: { ...report, storage_source: 'local' }, savedToCloud: false };
  }
}

export async function fetchReportByIdOrSlug(idOrSlug: string): Promise<PsychometricReport | null> {
  const localAll = readLocalReports();
  const localMatch =
    localAll[idOrSlug] ||
    Object.values(localAll).find((item) => item.id === idOrSlug);

  const supabase = getSupabaseClient();
  if (!supabase) {
    return localMatch ?? null;
  }

  try {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
    const column = isUuid ? 'id' : 'share_slug';

    const { data, error } = await supabase
      .from('psychometric_reports')
      .select('*')
      .eq(column, idOrSlug)
      .maybeSingle();

    if (error || !data) {
      return localMatch ?? null;
    }

    return {
      id: data.id,
      share_slug: data.share_slug,
      student_name: data.student_name,
      class_level: data.class_level,
      current_stream: data.current_stream,
      answers: data.answers,
      trait_scores: data.trait_scores,
      top_traits: data.top_traits,
      persona_title: data.persona_title,
      persona_summary: localMatch?.persona_summary ?? '',
      recommendations: data.recommendations,
      created_at: data.created_at,
      storage_source: 'supabase',
    };
  } catch {
    return localMatch ?? null;
  }
}

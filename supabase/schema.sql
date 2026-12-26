-- PathFinder AI - Supabase Schema
-- Psychometric Career Assessment for Class 10 & Class 12 Students

-- Enable pgcrypto if not already enabled (for gen_random_uuid)
create extension if not exists pgcrypto;

-- 1. Main reports table
create table if not exists public.psychometric_reports (
  id uuid primary key default gen_random_uuid(),
  share_slug text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  student_name text,
  class_level smallint not null check (class_level in (10, 12)),
  current_stream text check (
    current_stream is null
    or current_stream in ('PCB', 'PCM', 'Commerce', 'Humanities')
  ),
  answers jsonb not null,
  trait_scores jsonb not null,
  top_traits text[] not null check (cardinality(top_traits) >= 2),
  persona_title text not null,
  recommendations jsonb not null,
  created_at timestamptz not null default now()
);

-- 2. Indexes for fast lookup by share_slug, owner, and recent reports
create index if not exists idx_psychometric_reports_user_id
  on public.psychometric_reports (user_id)
  where user_id is not null;

create index if not exists idx_psychometric_reports_created_at_desc
  on public.psychometric_reports (created_at desc);

-- 3. Grant Data API access to anon and authenticated roles (RLS enforces row-level rules)
grant usage on schema public to anon, authenticated;
grant select, insert on public.psychometric_reports to anon, authenticated;

-- 4. Enable Row Level Security (RLS)
alter table public.psychometric_reports enable row level security;

-- Allow anonymous students (user_id IS NULL) and authenticated users (matching auth.uid())
-- to submit new psychometric reports.
create policy "Allow anonymous and owner report submissions"
  on public.psychometric_reports
  for insert
  to anon, authenticated
  with check (
    user_id is null
    or (select auth.uid()) = user_id
  );

-- Allow reading reports by share_slug (for shareable /report/:id links)
-- or by the authenticated owner.
create policy "Allow reading shared reports and owner reports"
  on public.psychometric_reports
  for select
  to anon, authenticated
  using (
    share_slug is not null
    or (select auth.uid()) = user_id
  );

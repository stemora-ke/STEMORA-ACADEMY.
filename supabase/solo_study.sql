-- STEMORA ACADEMY Solo Study data
-- Run once in Supabase Dashboard > SQL Editor after the main schema.sql.
-- All records are private to the authenticated learner who owns them.

create table if not exists public.topic_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references auth.users (id) on delete cascade,
  topic_key text not null,
  division text not null check (division in ('Junior School', 'Senior School')),
  grade text not null,
  subject text not null,
  strand_name text not null,
  sub_strand_name text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint topic_progress_learner_topic_unique unique (learner_id, topic_key)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references auth.users (id) on delete cascade,
  division text not null check (division in ('Junior School', 'Senior School')),
  grade text not null,
  subject text not null,
  duration_seconds integer not null check (duration_seconds between 1 and 86400),
  started_at timestamptz not null,
  ended_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint study_sessions_valid_range check (ended_at > started_at)
);

create index if not exists study_sessions_learner_started_idx
  on public.study_sessions (learner_id, started_at desc);

create table if not exists public.study_preferences (
  learner_id uuid primary key references auth.users (id) on delete cascade,
  youtube_url text,
  audio_url text,
  updated_at timestamptz not null default now()
);

alter table public.topic_progress enable row level security;
alter table public.study_sessions enable row level security;
alter table public.study_preferences enable row level security;

drop policy if exists "Learners manage their own topic progress" on public.topic_progress;
create policy "Learners manage their own topic progress"
  on public.topic_progress for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

drop policy if exists "Learners view their own study sessions" on public.study_sessions;
create policy "Learners view their own study sessions"
  on public.study_sessions for select
  to authenticated
  using (auth.uid() = learner_id);

drop policy if exists "Learners create their own study sessions" on public.study_sessions;
create policy "Learners create their own study sessions"
  on public.study_sessions for insert
  to authenticated
  with check (auth.uid() = learner_id);

drop policy if exists "Learners manage their own study preferences" on public.study_preferences;
create policy "Learners manage their own study preferences"
  on public.study_preferences for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

grant select, insert, update, delete on public.topic_progress to authenticated;
grant select, insert on public.study_sessions to authenticated;
grant select, insert, update, delete on public.study_preferences to authenticated;

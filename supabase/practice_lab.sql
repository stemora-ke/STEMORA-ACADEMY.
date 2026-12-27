-- STEMORA ACADEMY Practice Lab data
-- Run once in Supabase Dashboard > SQL Editor.
-- Row-level security keeps each learner's question sets private.

create table if not exists public.practice_sets (
  id text primary key,
  learner_id uuid not null references auth.users (id) on delete cascade,
  division text not null check (division in ('Junior School', 'Senior School')),
  grade text not null,
  subject text not null,
  title text not null check (length(trim(title)) between 1 and 100),
  questions jsonb not null default '[]'::jsonb,
  attempts jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists practice_sets_learner_updated_idx
  on public.practice_sets (learner_id, updated_at desc);

alter table public.practice_sets enable row level security;

drop policy if exists "Learners manage their own practice sets" on public.practice_sets;
create policy "Learners manage their own practice sets"
  on public.practice_sets for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

grant select, insert, update, delete on public.practice_sets to authenticated;

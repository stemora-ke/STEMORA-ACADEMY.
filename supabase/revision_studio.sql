-- STEMORA ACADEMY Revision Studio data
-- Run once in Supabase Dashboard > SQL Editor.
-- Learners can access only their own flashcard decks and revision notebook.

create table if not exists public.revision_decks (
  id text primary key,
  learner_id uuid not null references auth.users (id) on delete cascade,
  division text not null check (division in ('Junior School', 'Senior School')),
  grade text not null,
  subject text not null,
  title text not null check (length(trim(title)) between 1 and 100),
  cards jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists revision_decks_learner_updated_idx
  on public.revision_decks (learner_id, updated_at desc);

create table if not exists public.revision_notes (
  learner_id uuid primary key references auth.users (id) on delete cascade,
  documents jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.revision_decks enable row level security;
alter table public.revision_notes enable row level security;

drop policy if exists "Learners manage their own revision decks" on public.revision_decks;
create policy "Learners manage their own revision decks"
  on public.revision_decks for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

drop policy if exists "Learners manage their own revision notes" on public.revision_notes;
create policy "Learners manage their own revision notes"
  on public.revision_notes for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

grant select, insert, update, delete on public.revision_decks to authenticated;
grant select, insert, update, delete on public.revision_notes to authenticated;

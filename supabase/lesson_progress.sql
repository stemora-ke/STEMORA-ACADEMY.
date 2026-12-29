-- Guided lesson progress synced to each learner's account.
-- Run once in Supabase Dashboard > SQL Editor.

create table if not exists public.lesson_progress (
  learner_id uuid not null references auth.users (id) on delete cascade,
  lesson_key text not null check (char_length(lesson_key) between 1 and 500),
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (learner_id, lesson_key)
);

create index if not exists lesson_progress_learner_updated_idx
  on public.lesson_progress (learner_id, updated_at desc);

alter table public.lesson_progress enable row level security;

drop policy if exists "Learners manage their own guided lesson progress" on public.lesson_progress;
create policy "Learners manage their own guided lesson progress"
  on public.lesson_progress for all
  to authenticated
  using (auth.uid() = learner_id)
  with check (auth.uid() = learner_id);

grant select, insert, update, delete on public.lesson_progress to authenticated;

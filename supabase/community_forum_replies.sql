-- STEMORA ACADEMY threaded subject-forum replies
-- Review and apply only after a separate test Supabase project is available.
-- This migration is intentionally not run against the current production project.

create table if not exists public.community_replies (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  author_display_name text not null default 'Learner',
  content text not null check (char_length(trim(content)) between 1 and 1000),
  status text not null default 'visible' check (status in ('visible', 'hidden')),
  created_at timestamptz not null default now()
);

create index if not exists community_replies_post_created_idx
  on public.community_replies (post_id, created_at asc);

drop trigger if exists community_reply_author_name on public.community_replies;
create trigger community_reply_author_name
  before insert on public.community_replies
  for each row execute function public.set_community_post_author_name();

alter table public.community_replies enable row level security;

drop policy if exists "Learners can read visible replies in visible threads" on public.community_replies;
create policy "Learners can read visible replies in visible threads"
  on public.community_replies for select to authenticated
  using (
    status = 'visible'
    and exists (
      select 1 from public.community_posts p
      where p.id = community_replies.post_id and p.status = 'visible'
    )
  );

drop policy if exists "Moderators can read all forum replies" on public.community_replies;
create policy "Moderators can read all forum replies"
  on public.community_replies for select to authenticated
  using (
    exists (
      select 1 from public.community_moderators m
      where m.learner_id = auth.uid()
    )
  );

drop policy if exists "Members can reply in joined visible threads" on public.community_replies;
create policy "Members can reply in joined visible threads"
  on public.community_replies for insert to authenticated
  with check (
    author_id = auth.uid()
    and status = 'visible'
    and exists (
      select 1
      from public.community_posts p
      join public.community_memberships m on m.group_id = p.group_id
      where p.id = community_replies.post_id
        and p.status = 'visible'
        and m.learner_id = auth.uid()
    )
  );

drop policy if exists "Authors can hide own replies" on public.community_replies;
create policy "Authors can hide own replies"
  on public.community_replies for update to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid() and status = 'hidden');

drop policy if exists "Moderators can hide forum replies" on public.community_replies;
create policy "Moderators can hide forum replies"
  on public.community_replies for update to authenticated
  using (
    exists (
      select 1 from public.community_moderators m
      where m.learner_id = auth.uid()
    )
  )
  with check (
    status in ('visible', 'hidden')
    and exists (
      select 1 from public.community_moderators m
      where m.learner_id = auth.uid()
    )
  );

grant select, insert on public.community_replies to authenticated;
grant update(status) on public.community_replies to authenticated;

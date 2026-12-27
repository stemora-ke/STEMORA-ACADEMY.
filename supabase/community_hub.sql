-- STEMORA ACADEMY Community Hub v1
-- Run once in Supabase Dashboard > SQL Editor after the core profile schema.
-- No direct messages or open stranger-to-stranger calls are included.

create table if not exists public.community_groups (
  id text primary key,
  name text not null unique,
  subject text not null,
  description text not null,
  accent text not null default '#9B7BFF',
  created_at timestamptz not null default now()
);

insert into public.community_groups (id, name, subject, description, accent) values
  ('biology-circle', 'Biology Circle', 'Biology', 'Explore living systems, ask questions and share discoveries.', '#65D98A'),
  ('chemistry-lab', 'Chemistry Lab', 'Chemistry', 'Discuss reactions, practical science and the world of matter.', '#FF75C8'),
  ('physics-universe', 'Physics Universe', 'Physics', 'Make sense of forces, energy, waves and the universe.', '#68B9FF'),
  ('maths-arena', 'Mathematics Arena', 'Mathematics', 'Solve problems together and explain your reasoning.', '#38D9F5'),
  ('tech-makers', 'Tech Makers', 'Technology', 'Share coding projects, digital ideas and useful tools.', '#B58CFF'),
  ('curious-minds', 'Curious Minds', 'General', 'A cross-subject space for thoughtful academic questions.', '#FBBF24')
on conflict (id) do update set
  name = excluded.name,
  subject = excluded.subject,
  description = excluded.description,
  accent = excluded.accent;

create table if not exists public.community_memberships (
  group_id text not null references public.community_groups(id) on delete cascade,
  learner_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, learner_id)
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  group_id text not null references public.community_groups(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  author_display_name text not null default 'Learner',
  content text not null check (char_length(trim(content)) between 1 and 1200),
  status text not null default 'visible' check (status in ('visible', 'hidden')),
  created_at timestamptz not null default now()
);

create index if not exists community_posts_group_created_idx
  on public.community_posts (group_id, created_at desc);

create table if not exists public.community_moderators (
  learner_id uuid primary key references auth.users(id) on delete cascade,
  assigned_at timestamptz not null default now()
);

create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.community_posts(id) on delete cascade,
  reason text not null check (reason in ('Unkind or bullying', 'Spam', 'Unsafe personal information', 'Other concern')),
  details text check (details is null or char_length(details) <= 500),
  created_at timestamptz not null default now(),
  unique (reporter_id, post_id)
);

create or replace function public.set_community_post_author_name()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  select coalesce(nullif(trim(p.display_name), ''), 'Learner')
    into new.author_display_name
    from public.profiles p
   where p.id = new.author_id;
  if new.author_display_name is null then
    new.author_display_name := 'Learner';
  end if;
  return new;
end;
$$;

drop trigger if exists community_post_author_name on public.community_posts;
create trigger community_post_author_name
  before insert on public.community_posts
  for each row execute function public.set_community_post_author_name();

alter table public.community_groups enable row level security;
alter table public.community_memberships enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_reports enable row level security;
alter table public.community_moderators enable row level security;

drop policy if exists "Signed-in learners can view community groups" on public.community_groups;
create policy "Signed-in learners can view community groups"
  on public.community_groups for select to authenticated using (true);

drop policy if exists "Learners can view their own community memberships" on public.community_memberships;
create policy "Learners can view their own community memberships"
  on public.community_memberships for select to authenticated using (auth.uid() = learner_id);

drop policy if exists "Learners can join community groups" on public.community_memberships;
create policy "Learners can join community groups"
  on public.community_memberships for insert to authenticated with check (auth.uid() = learner_id);

drop policy if exists "Learners can leave community groups" on public.community_memberships;
create policy "Learners can leave community groups"
  on public.community_memberships for delete to authenticated using (auth.uid() = learner_id);

drop policy if exists "Moderators can view all community posts" on public.community_posts;
create policy "Moderators can view all community posts"
  on public.community_posts for select to authenticated
  using (
    exists (
      select 1 from public.community_moderators moderator
       where moderator.learner_id = auth.uid()
    )
  );

drop policy if exists "Signed-in learners can read visible community posts" on public.community_posts;
create policy "Signed-in learners can read visible community posts"
  on public.community_posts for select to authenticated using (status = 'visible');

drop policy if exists "Learners can create their own community posts" on public.community_posts;
create policy "Learners can create posts in groups they joined"
  on public.community_posts for insert to authenticated
  with check (
    auth.uid() = author_id
    and exists (
      select 1 from public.community_memberships m
       where m.group_id = community_posts.group_id
         and m.learner_id = auth.uid()
    )
  );

drop policy if exists "Authors can hide their own community posts" on public.community_posts;
create policy "Authors can hide their own community posts"
  on public.community_posts for update to authenticated
  using (auth.uid() = author_id) with check (auth.uid() = author_id and status = 'hidden');

drop policy if exists "Moderators can view community reports" on public.community_reports;
create policy "Moderators can view community reports"
  on public.community_reports for select to authenticated
  using (
    exists (
      select 1 from public.community_moderators m
       where m.learner_id = auth.uid()
    )
  );

drop policy if exists "Moderators can hide reported posts" on public.community_posts;
create policy "Moderators can hide reported posts"
  on public.community_posts for update to authenticated
  using (
    exists (
      select 1 from public.community_moderators m
       where m.learner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.community_moderators m
       where m.learner_id = auth.uid()
    )
    and status in ('visible', 'hidden')
  );

drop policy if exists "Moderators can view their moderator status" on public.community_moderators;
create policy "Moderators can view their moderator status"
  on public.community_moderators for select to authenticated
  using (auth.uid() = learner_id);

drop policy if exists "Learners can report community posts" on public.community_reports;
create policy "Learners can report community posts"
  on public.community_reports for insert to authenticated with check (auth.uid() = reporter_id);

grant select on public.community_groups to authenticated;
grant select, insert, delete on public.community_memberships to authenticated;
grant select, insert, update on public.community_posts to authenticated;
grant select, insert on public.community_reports to authenticated;
grant select on public.community_moderators to authenticated;

-- Reports are intentionally not readable by ordinary learners.
-- Review them through a trusted moderator/admin workflow using server-side credentials only.

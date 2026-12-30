-- STEMORA ACADEMY Study Connections + Talk Time prototype
-- Apply only to the TEST Supabase project. Do not run in production until reviewed.
create extension if not exists pgcrypto;

alter table public.profiles add column if not exists study_discoverable boolean not null default false;

create table if not exists public.study_connections (
 id uuid primary key default gen_random_uuid(),
 requester_id uuid not null references auth.users(id) on delete cascade,
 recipient_id uuid not null references auth.users(id) on delete cascade,
 status text not null default 'pending' check(status in ('pending','accepted','declined')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(requester_id <> recipient_id),
 unique(requester_id,recipient_id)
);
create index if not exists study_connections_recipient_idx on public.study_connections(recipient_id,status);

create table if not exists public.study_messages (
 id uuid primary key default gen_random_uuid(),
 connection_id uuid not null references public.study_connections(id) on delete cascade,
 sender_id uuid not null references auth.users(id) on delete cascade,
 content text not null check(char_length(trim(content)) between 1 and 1200),
 created_at timestamptz not null default now()
);
create index if not exists study_messages_connection_idx on public.study_messages(connection_id,created_at);

create table if not exists public.study_blocks (
 blocker_id uuid not null references auth.users(id) on delete cascade,
 blocked_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(blocker_id,blocked_id),
 check(blocker_id <> blocked_id)
);
create table if not exists public.study_safety_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references auth.users(id) on delete cascade,
 connection_id uuid not null references public.study_connections(id) on delete cascade,
 details text not null check(char_length(trim(details)) between 1 and 500),
 status text not null default 'open' check(status in ('open','reviewed','actioned')),
 created_at timestamptz not null default now()
);

create table if not exists public.talk_time_events (
 id uuid primary key default gen_random_uuid(),
 organizer_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(trim(title)) between 3 and 100),
 subject text not null,
 starts_at timestamptz not null,
 duration_minutes int not null check(duration_minutes between 15 and 120),
 status text not null default 'scheduled' check(status in ('scheduled','cancelled','completed')),
 created_at timestamptz not null default now()
);
create table if not exists public.talk_time_rsvps (
 event_id uuid not null references public.talk_time_events(id) on delete cascade,
 learner_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(event_id,learner_id)
);

create or replace function public.search_stemora_learners(search_text text)
returns table(id uuid,display_name text,division text,grade text)
language sql stable security definer set search_path=''
as $$
 select p.id,p.display_name,p.division,p.grade
 from public.profiles p
 where auth.uid() is not null
   and char_length(trim(coalesce(search_text,''))) >= 2
   and p.display_name ilike '%' || trim(search_text) || '%'
   and p.id <> auth.uid()
   and p.study_discoverable = true
 order by p.display_name
 limit 20;
$$;
revoke all on function public.search_stemora_learners(text) from public;
grant execute on function public.search_stemora_learners(text) to authenticated;

create or replace function public.study_connection_allowed(connection uuid, learner uuid)
returns boolean language sql stable security definer set search_path=''
as $$
 select exists(select 1 from public.study_connections c
 where c.id=connection and c.status='accepted'
 and (c.requester_id=learner or c.recipient_id=learner)
 and not exists(select 1 from public.study_blocks b
  where (b.blocker_id=c.requester_id and b.blocked_id=c.recipient_id)
     or (b.blocker_id=c.recipient_id and b.blocked_id=c.requester_id)));
$$;
revoke all on function public.study_connection_allowed(uuid,uuid) from public;
grant execute on function public.study_connection_allowed(uuid,uuid) to authenticated;

alter table public.study_connections enable row level security;
alter table public.study_messages enable row level security;
alter table public.study_blocks enable row level security;
alter table public.study_safety_reports enable row level security;
alter table public.talk_time_events enable row level security;
alter table public.talk_time_rsvps enable row level security;

drop policy if exists "Connection participants can view" on public.study_connections;
create policy "Connection participants can view" on public.study_connections for select to authenticated
using(auth.uid()=requester_id or auth.uid()=recipient_id);
drop policy if exists "Learners can request connections" on public.study_connections;
create policy "Learners can request connections" on public.study_connections for insert to authenticated
with check(auth.uid()=requester_id and status='pending'
 and not exists(select 1 from public.study_blocks b where
 (b.blocker_id=requester_id and b.blocked_id=recipient_id) or
 (b.blocker_id=recipient_id and b.blocked_id=requester_id)));
drop policy if exists "Recipients can respond to requests" on public.study_connections;
create policy "Recipients can respond to requests" on public.study_connections for update to authenticated
using(auth.uid()=recipient_id and status='pending')
with check(auth.uid()=recipient_id and status in ('accepted','declined'));

drop policy if exists "Accepted connection members can read messages" on public.study_messages;
create policy "Accepted connection members can read messages" on public.study_messages for select to authenticated
using(public.study_connection_allowed(connection_id,auth.uid()));
drop policy if exists "Accepted connection members can send messages" on public.study_messages;
create policy "Accepted connection members can send messages" on public.study_messages for insert to authenticated
with check(sender_id=auth.uid() and public.study_connection_allowed(connection_id,auth.uid()));

drop policy if exists "Learners manage own blocks" on public.study_blocks;
create policy "Learners manage own blocks" on public.study_blocks for all to authenticated
using(blocker_id=auth.uid()) with check(blocker_id=auth.uid());
drop policy if exists "Learners can report own connection concerns" on public.study_safety_reports;
create policy "Learners can report own connection concerns" on public.study_safety_reports for insert to authenticated
with check(reporter_id=auth.uid() and public.study_connection_allowed(connection_id,auth.uid()));
drop policy if exists "Learners can view own reports" on public.study_safety_reports;
create policy "Learners can view own reports" on public.study_safety_reports for select to authenticated
using(reporter_id=auth.uid());

drop policy if exists "Signed in learners can view scheduled Talk Time" on public.talk_time_events;
create policy "Signed in learners can view scheduled Talk Time" on public.talk_time_events for select to authenticated
using(status='scheduled' or organizer_id=auth.uid());
drop policy if exists "Learners can create Talk Time sessions" on public.talk_time_events;
create policy "Learners can create Talk Time sessions" on public.talk_time_events for insert to authenticated
with check(organizer_id=auth.uid() and status='scheduled' and starts_at>now());
drop policy if exists "Organizers can update own Talk Time sessions" on public.talk_time_events;
create policy "Organizers can update own Talk Time sessions" on public.talk_time_events for update to authenticated
using(organizer_id=auth.uid()) with check(organizer_id=auth.uid());
drop policy if exists "Learners can RSVP" on public.talk_time_rsvps;
create policy "Learners can RSVP" on public.talk_time_rsvps for insert to authenticated
with check(learner_id=auth.uid() and exists(select 1 from public.talk_time_events e where e.id=event_id and e.status='scheduled'));
drop policy if exists "Learners can view own RSVPs" on public.talk_time_rsvps;
create policy "Learners can view own RSVPs" on public.talk_time_rsvps for select to authenticated
using(learner_id=auth.uid());

grant select,insert,update on public.study_connections to authenticated;
grant select,insert on public.study_messages to authenticated;
grant select,insert,update,delete on public.study_blocks to authenticated;
grant select,insert,update on public.study_safety_reports to authenticated;
grant select,insert,update on public.talk_time_events to authenticated;
grant select,insert on public.talk_time_rsvps to authenticated;

-- Moderators are assigned by a trusted project administrator in community_moderators.
drop policy if exists "Designated moderators can review study safety reports" on public.study_safety_reports;
create policy "Designated moderators can review study safety reports" on public.study_safety_reports for select to authenticated
using(exists(select 1 from public.community_moderators m where m.learner_id=auth.uid()));
drop policy if exists "Designated moderators can update study safety reports" on public.study_safety_reports;
create policy "Designated moderators can update study safety reports" on public.study_safety_reports for update to authenticated
using(exists(select 1 from public.community_moderators m where m.learner_id=auth.uid()))
with check(status in ('open','reviewed','actioned') and exists(select 1 from public.community_moderators m where m.learner_id=auth.uid()));

create or replace function public.study_connection_partner(connection uuid)
returns table(display_name text, grade text, division text)
language sql stable security definer set search_path=''
as $$
 select p.display_name,p.grade,p.division
 from public.study_connections c
 join public.profiles p on p.id=case when c.requester_id=auth.uid() then c.recipient_id else c.requester_id end
 where c.id=connection and c.status='accepted'
 and (c.requester_id=auth.uid() or c.recipient_id=auth.uid())
 and not exists(select 1 from public.study_blocks b where
  (b.blocker_id=c.requester_id and b.blocked_id=c.recipient_id) or
  (b.blocker_id=c.recipient_id and b.blocked_id=c.requester_id));
$$;
revoke all on function public.study_connection_partner(uuid) from public;
grant execute on function public.study_connection_partner(uuid) to authenticated;


-- Additional hardening for the test prototype.
-- Prevent the same two learners from creating duplicate connections in opposite directions.
create unique index if not exists study_connections_unordered_pair_idx
on public.study_connections (
 least(requester_id, recipient_id),
 greatest(requester_id, recipient_id)
);

-- Only accept connection requests for profiles that explicitly opted into discovery.
drop policy if exists "Learners can request connections" on public.study_connections;
create policy "Learners can request connections" on public.study_connections for insert to authenticated
with check (
 requester_id = auth.uid()
 and status = 'pending'
 and exists (
   select 1 from public.profiles p
   where p.id = recipient_id and p.study_discoverable = true
 )
 and not exists (
   select 1 from public.study_blocks b
   where (b.blocker_id = requester_id and b.blocked_id = recipient_id)
      or (b.blocker_id = recipient_id and b.blocked_id = requester_id)
 )
);

-- Hide learners who have blocked the current learner, or whom the current learner blocked.
create or replace function public.search_stemora_learners(search_text text)
returns table(id uuid, display_name text, division text, grade text)
language sql stable security definer set search_path = ''
as $$
 select p.id, p.display_name, p.division, p.grade
 from public.profiles p
 where auth.uid() is not null
   and char_length(trim(coalesce(search_text, ''))) >= 2
   and p.display_name ilike '%' || trim(search_text) || '%'
   and p.id <> auth.uid()
   and p.study_discoverable = true
   and not exists (
     select 1 from public.study_blocks b
     where (b.blocker_id = auth.uid() and b.blocked_id = p.id)
        or (b.blocker_id = p.id and b.blocked_id = auth.uid())
   )
 order by p.display_name
 limit 20;
$$;

-- Bind the accepted-connection check to the authenticated caller rather than
-- accepting a caller-supplied learner ID.
create or replace function public.study_connection_allowed_current(connection uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
 select exists (
   select 1
   from public.study_connections c
   where c.id = connection
     and c.status = 'accepted'
     and (c.requester_id = auth.uid() or c.recipient_id = auth.uid())
     and not exists (
       select 1 from public.study_blocks b
       where (b.blocker_id = c.requester_id and b.blocked_id = c.recipient_id)
          or (b.blocker_id = c.recipient_id and b.blocked_id = c.requester_id)
     )
 );
$$;
revoke all on function public.study_connection_allowed_current(uuid) from public;
grant execute on function public.study_connection_allowed_current(uuid) to authenticated;

drop policy if exists "Accepted connection members can read messages" on public.study_messages;
create policy "Accepted connection members can read messages" on public.study_messages for select to authenticated
using (public.study_connection_allowed_current(connection_id));
drop policy if exists "Accepted connection members can send messages" on public.study_messages;
create policy "Accepted connection members can send messages" on public.study_messages for insert to authenticated
with check (sender_id = auth.uid() and public.study_connection_allowed_current(connection_id));

drop policy if exists "Learners can report own connection concerns" on public.study_safety_reports;
create policy "Learners can report own connection concerns" on public.study_safety_reports for insert to authenticated
with check (reporter_id = auth.uid() and public.study_connection_allowed_current(connection_id));

-- Keep learner and moderator updates limited to the status field.
revoke update on public.study_connections from authenticated;
grant update(status) on public.study_connections to authenticated;
revoke update on public.study_safety_reports from authenticated;
grant update(status) on public.study_safety_reports to authenticated;

-- RSVP upsert needs an update policy for the same learner and event.
drop policy if exists "Learners can update own RSVP" on public.talk_time_rsvps;
create policy "Learners can update own RSVP" on public.talk_time_rsvps for update to authenticated
using (learner_id = auth.uid())
with check (
 learner_id = auth.uid()
 and exists (
   select 1 from public.talk_time_events e
   where e.id = event_id and e.status = 'scheduled'
 )
);
grant update on public.talk_time_rsvps to authenticated;

-- Remove the older helper that accepted an arbitrary learner argument.
drop function if exists public.study_connection_allowed(uuid, uuid);

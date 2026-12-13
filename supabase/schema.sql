-- =====================================================================
-- REBOOT platform — core database design (Supabase / PostgreSQL)
--
-- STATUS: design draft. This file has NOT been applied to a database yet;
-- the prototype runs entirely on browser storage. Review, then apply with
-- `supabase db push` (or paste into the SQL editor) on a fresh project.
--
-- Three rules shape everything below:
--   1. A person's development content is theirs. Reflections, the Life
--      Compass and Learning Circle answers are readable by their owner only.
--      There is deliberately NO administrator policy on those tables.
--   2. A facilitator sees participation metadata, plus whatever a student
--      has explicitly shared (share_level), through functions that return
--      only those columns. Row Level Security alone cannot hide columns.
--   3. The CRM lives in its own schema and never references development
--      content. Organisations only ever see their own members.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- enums
create type app_role as enum (
  'super_admin', 'reboot_admin', 'org_admin', 'facilitator',
  'student', 'young_professional', 'partner'
);
create type circle_mode  as enum ('guided', 'independent', 'accelerated');
create type circle_phase as enum ('thinking', 'reality', 'done');
create type circle_stage as enum ('notice', 'best_guess', 'try_something', 'learn', 'reboot');
create type share_level  as enum ('none', 'takeaway', 'full');
create type kcel         as enum ('keep', 'change', 'explore', 'let_go');
create type engine       as enum ('energy', 'decisions', 'focus', 'execution', 'habits', 'learning', 'support', 'ai');
create type outcome      as enum ('achievement', 'wellbeing', 'relationships', 'impact');
create type direction    as enum ('up', 'steady', 'down');
create type mindset      as enum ('victim', 'follower', 'director');
create type belief_origin as enum ('mine', 'inherited', 'mixed');
create type coaching_role as enum ('mirror', 'challenger', 'scaffold', 'release', 'safety_net');

-- ------------------------------------------------- identity and tenancy
create table profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null default '',
  locale        text not null default 'en' check (locale in ('en', 'nl')),
  compass_revisit_on date,
  created_at    timestamptz not null default now()
);

-- Platform staff (REBOOT itself). Everyone else gets roles per organisation.
create table platform_roles (
  user_id uuid primary key references profiles (id) on delete cascade,
  role    app_role not null check (role in ('super_admin', 'reboot_admin'))
);

create table organizations (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  kind       text not null check (kind in ('research_university', 'university_of_applied_sciences', 'company', 'training_organisation', 'partner')),
  city       text,
  created_at timestamptz not null default now()
);

create table organization_memberships (
  org_id  uuid not null references organizations (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  role    app_role not null check (role in ('org_admin', 'facilitator', 'student', 'young_professional', 'partner')),
  primary key (org_id, user_id)
);
create index on organization_memberships (user_id);

create table programmes (
  id        uuid primary key default gen_random_uuid(),
  org_id    uuid not null references organizations (id) on delete cascade,
  name      text not null,
  starts_on date,
  ends_on   date
);
create index on programmes (org_id);

create table cohorts (
  id           uuid primary key default gen_random_uuid(),
  programme_id uuid not null references programmes (id) on delete cascade,
  name         text not null,
  -- 1 Enter · 2 Learn the Moves · 3 Go Individual · 4 Step Back · 5 Move Beyond REBOOT
  anchor       smallint not null default 1 check (anchor between 1 and 5)
);
create index on cohorts (programme_id);

create table cohort_facilitators (
  cohort_id uuid not null references cohorts (id) on delete cascade,
  user_id   uuid not null references profiles (id) on delete cascade,
  primary key (cohort_id, user_id)
);
create index on cohort_facilitators (user_id);

create table enrolments (
  cohort_id   uuid not null references cohorts (id) on delete cascade,
  user_id     uuid not null references profiles (id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key (cohort_id, user_id)
);
create index on enrolments (user_id);

-- Commercial model is kept apart from access rules so plans can change freely.
create table subscriptions (
  id        uuid primary key default gen_random_uuid(),
  org_id    uuid references organizations (id) on delete cascade,
  user_id   uuid references profiles (id) on delete cascade,
  plan      text not null,
  seats     integer check (seats is null or seats >= 0),
  status    text not null default 'active' check (status in ('trial', 'active', 'paused', 'ended')),
  starts_on date not null default current_date,
  ends_on   date,
  check ((org_id is null) <> (user_id is null)) -- exactly one holder
);

-- --------------------------------------- personal development (private)
-- Part 1 · Tool 1 — the Origin Audit
create table origin_beliefs (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles (id) on delete cascade,
  position   smallint not null check (position between 1 and 5),
  belief     text not null default '',
  source     text not null default '',
  origin     belief_origin,
  updated_at timestamptz not null default now(),
  unique (user_id, position)
);

-- Part 1 · Tools 2 and 15 — the Compass Draft and its revisits.
-- One working draft per person (is_snapshot = false) plus dated snapshots.
create table life_compasses (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references profiles (id) on delete cascade,
  is_snapshot       boolean not null default false,
  cause             text not null default '',        -- core values
  hollow_test       text not null default '',
  admired           text not null default '',        -- character
  words             text[] not null default array['', '', ''] check (array_length(words, 1) = 3),
  circled           smallint check (circled between 0 and 2),
  ordinary_tuesday  text not null default '',        -- experiences and lifestyle
  cost              text not null default '',        -- principles
  never_compromise  text not null default '',
  created_at        timestamptz not null default now()
);
create unique index life_compasses_one_draft on life_compasses (user_id) where not is_snapshot;
create index on life_compasses (user_id, created_at desc);

-- Part 1 · Tool 3 — the Three Cards
create table daily_cards (
  user_id      uuid not null references profiles (id) on delete cascade,
  day          date not null,
  honest_start mindset not null,
  primary key (user_id, day)
);

-- Part 2 — one row per person per engine
create table engine_profiles (
  user_id    uuid not null references profiles (id) on delete cascade,
  engine     engine not null,
  reflection text not null default '',
  is_focus   boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, engine)
);
create unique index engine_profiles_one_focus on engine_profiles (user_id) where is_focus;

-- Answers to the steps of any of the fifteen tools (tool_id matches the app's content file)
create table tool_responses (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles (id) on delete cascade,
  tool_id    text not null,
  step       smallint not null check (step >= 0),
  response   text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, tool_id, step)
);

-- The Learning Circle. The row holds metadata; the words live in circle_answers.
create table learning_circles (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles (id) on delete cascade,
  cohort_id  uuid references cohorts (id) on delete set null,
  mode       circle_mode not null,
  phase      circle_phase not null default 'thinking',
  stage      circle_stage not null default 'notice',
  step       smallint not null default 0 check (step >= 0),
  engine     engine,
  share      share_level not null default 'none',
  outcome    kcel,
  takeaway   text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on learning_circles (user_id, updated_at desc);
create index on learning_circles (cohort_id);

create table circle_answers (
  circle_id uuid not null references learning_circles (id) on delete cascade,
  key       text not null,           -- e.g. 'moment', 'guessWhen', 'iThink'
  value     jsonb not null,          -- text, a list of ticked prompts, or the Task/Me/People/Place marks
  primary key (circle_id, key)
);

-- Part 3 — dated snapshots of the four outcomes. Direction is the person's
-- own comparison with their previous snapshot. There is no score column.
create table outcome_snapshots (
  id       uuid primary key default gen_random_uuid(),
  user_id  uuid not null references profiles (id) on delete cascade,
  taken_at timestamptz not null default now()
);
create index on outcome_snapshots (user_id, taken_at desc);

create table outcome_entries (
  snapshot_id uuid not null references outcome_snapshots (id) on delete cascade,
  outcome     outcome not null,
  reflection  text not null default '',
  direction   direction,
  primary key (snapshot_id, outcome)
);

-- ----------------------------------------------------------- facilitator
-- A facilitator's notes on their own interventions. Visible to the author only.
create table facilitator_notes (
  id             uuid primary key default gen_random_uuid(),
  facilitator_id uuid not null references profiles (id) on delete cascade,
  cohort_id      uuid not null references cohorts (id) on delete cascade,
  student_id     uuid references profiles (id) on delete set null,
  role           coaching_role not null,
  body           text not null,
  created_at     timestamptz not null default now()
);
create index on facilitator_notes (facilitator_id, created_at desc);

-- ------------------------------------------------------------- audit log
create table audit_log (
  id        bigint generated always as identity primary key,
  actor_id  uuid references profiles (id) on delete set null,
  action    text not null,
  entity    text not null,
  entity_id text,
  meta      jsonb not null default '{}'::jsonb,
  at        timestamptz not null default now()
);

-- ============================================================== helpers
create or replace function public.is_platform_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from platform_roles where user_id = auth.uid());
$$;

create or replace function public.is_org_member(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from organization_memberships where org_id = org and user_id = auth.uid());
$$;

create or replace function public.is_org_admin(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from organization_memberships
    where org_id = org and user_id = auth.uid() and role = 'org_admin'
  );
$$;

create or replace function public.facilitates_cohort(cohort uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from cohort_facilitators where cohort_id = cohort and user_id = auth.uid());
$$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger learning_circles_touch before update on learning_circles
  for each row execute function public.touch_updated_at();
create trigger engine_profiles_touch before update on engine_profiles
  for each row execute function public.touch_updated_at();
create trigger tool_responses_touch before update on tool_responses
  for each row execute function public.touch_updated_at();
create trigger origin_beliefs_touch before update on origin_beliefs
  for each row execute function public.touch_updated_at();

-- ==================================================== row level security
alter table profiles                 enable row level security;
alter table platform_roles           enable row level security;
alter table organizations            enable row level security;
alter table organization_memberships enable row level security;
alter table programmes               enable row level security;
alter table cohorts                  enable row level security;
alter table cohort_facilitators      enable row level security;
alter table enrolments               enable row level security;
alter table subscriptions            enable row level security;
alter table origin_beliefs           enable row level security;
alter table life_compasses           enable row level security;
alter table daily_cards              enable row level security;
alter table engine_profiles          enable row level security;
alter table tool_responses           enable row level security;
alter table learning_circles         enable row level security;
alter table circle_answers           enable row level security;
alter table outcome_snapshots        enable row level security;
alter table outcome_entries          enable row level security;
alter table facilitator_notes        enable row level security;
alter table audit_log                enable row level security;

-- profiles: your own row; platform admins may read names for support.
create policy profiles_self on profiles for all
  using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_admin_read on profiles for select
  using (public.is_platform_admin());

create policy platform_roles_read on platform_roles for select
  using (user_id = auth.uid() or public.is_platform_admin());

-- tenancy: an organisation is visible to its members and to platform admins only.
create policy orgs_read on organizations for select
  using (public.is_org_member(id) or public.is_platform_admin());
create policy orgs_write on organizations for all
  using (public.is_platform_admin()) with check (public.is_platform_admin());

create policy memberships_read on organization_memberships for select
  using (user_id = auth.uid() or public.is_org_admin(org_id) or public.is_platform_admin());
create policy memberships_write on organization_memberships for all
  using (public.is_org_admin(org_id) or public.is_platform_admin())
  with check (public.is_org_admin(org_id) or public.is_platform_admin());

create policy programmes_read on programmes for select
  using (public.is_org_member(org_id) or public.is_platform_admin());
create policy programmes_write on programmes for all
  using (public.is_org_admin(org_id) or public.is_platform_admin())
  with check (public.is_org_admin(org_id) or public.is_platform_admin());

create policy cohorts_read on cohorts for select using (
  public.is_platform_admin()
  or exists (select 1 from programmes p where p.id = programme_id and public.is_org_member(p.org_id))
);
create policy cohorts_write on cohorts for all using (
  public.is_platform_admin()
  or exists (select 1 from programmes p where p.id = programme_id and public.is_org_admin(p.org_id))
) with check (
  public.is_platform_admin()
  or exists (select 1 from programmes p where p.id = programme_id and public.is_org_admin(p.org_id))
);
-- Facilitators may move their own cohort between Anchor Encounters.
create policy cohorts_anchor on cohorts for update
  using (public.facilitates_cohort(id)) with check (public.facilitates_cohort(id));

create policy cohort_facilitators_read on cohort_facilitators for select using (
  user_id = auth.uid() or public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
);
create policy cohort_facilitators_write on cohort_facilitators for all using (
  public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
) with check (
  public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
);

create policy enrolments_read on enrolments for select using (
  user_id = auth.uid() or public.facilitates_cohort(cohort_id) or public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
);
create policy enrolments_write on enrolments for all using (
  public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
) with check (
  public.is_platform_admin()
  or exists (select 1 from cohorts c join programmes p on p.id = c.programme_id
             where c.id = cohort_id and public.is_org_admin(p.org_id))
);

create policy subscriptions_read on subscriptions for select using (
  user_id = auth.uid() or public.is_platform_admin()
  or (org_id is not null and public.is_org_admin(org_id))
);
create policy subscriptions_write on subscriptions for all
  using (public.is_platform_admin()) with check (public.is_platform_admin());

-- Personal development: owner only. No facilitator, org or admin policy exists.
create policy origin_beliefs_owner on origin_beliefs for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy life_compasses_owner on life_compasses for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy daily_cards_owner on daily_cards for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy engine_profiles_owner on engine_profiles for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy tool_responses_owner on tool_responses for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy outcome_snapshots_owner on outcome_snapshots for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy outcome_entries_owner on outcome_entries for all
  using (exists (select 1 from outcome_snapshots s where s.id = snapshot_id and s.user_id = auth.uid()))
  with check (exists (select 1 from outcome_snapshots s where s.id = snapshot_id and s.user_id = auth.uid()));

-- Learning Circles: the table itself is owner-only. Facilitators never query
-- it directly; they call the functions further down.
create policy learning_circles_owner on learning_circles for all
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    -- a Circle can only be attached to a cohort its owner is enrolled in
    and (cohort_id is null or exists (
      select 1 from enrolments e
      where e.cohort_id = learning_circles.cohort_id and e.user_id = auth.uid()
    ))
  );
create policy circle_answers_owner on circle_answers for all
  using (exists (select 1 from learning_circles c where c.id = circle_id and c.user_id = auth.uid()))
  with check (exists (select 1 from learning_circles c where c.id = circle_id and c.user_id = auth.uid()));
-- A whole Circle the student chose to share with the facilitator of its cohort.
create policy circle_answers_shared on circle_answers for select
  using (exists (
    select 1 from learning_circles c
    where c.id = circle_id and c.share = 'full' and c.cohort_id is not null
      and public.facilitates_cohort(c.cohort_id)
  ));

create policy facilitator_notes_author on facilitator_notes for all
  using (facilitator_id = auth.uid())
  with check (facilitator_id = auth.uid() and public.facilitates_cohort(cohort_id));

create policy audit_log_read on audit_log for select using (public.is_platform_admin());

-- ====================================== what a facilitator is allowed to see
-- Participation metadata for one cohort, plus the takeaway only where the
-- student set share to 'takeaway' or 'full'. Nothing else leaves the table.
create or replace function public.cohort_circle_participation(cohort uuid)
returns table (
  circle_id  uuid,
  student_id uuid,
  mode       circle_mode,
  phase      circle_phase,
  stage      circle_stage,
  engine     engine,
  outcome    kcel,
  share      share_level,
  takeaway   text,
  updated_at timestamptz
)
language sql stable security definer set search_path = public as $$
  select c.id, c.user_id, c.mode, c.phase, c.stage, c.engine, c.outcome, c.share,
         case when c.share in ('takeaway', 'full') then c.takeaway end,
         c.updated_at
  from learning_circles c
  where c.cohort_id = cohort
    and public.facilitates_cohort(cohort);
$$;

revoke all on function public.cohort_circle_participation(uuid) from public;
grant execute on function public.cohort_circle_participation(uuid) to authenticated;

-- Counts only, for organisation admins and institutional reporting.
create or replace function public.cohort_engagement(cohort uuid)
returns table (enrolled bigint, active_14d bigint, circles_started bigint, circles_closed bigint)
language sql stable security definer set search_path = public as $$
  select
    (select count(*) from enrolments e where e.cohort_id = cohort),
    (select count(distinct c.user_id) from learning_circles c
      where c.cohort_id = cohort and c.updated_at > now() - interval '14 days'),
    (select count(*) from learning_circles c where c.cohort_id = cohort),
    (select count(*) from learning_circles c where c.cohort_id = cohort and c.phase = 'done')
  where public.is_platform_admin()
     or public.facilitates_cohort(cohort)
     or exists (select 1 from cohorts co join programmes p on p.id = co.programme_id
                where co.id = cohort and public.is_org_admin(p.org_id));
$$;

revoke all on function public.cohort_engagement(uuid) from public;
grant execute on function public.cohort_engagement(uuid) to authenticated;

-- =================================================================== CRM
-- Relationship and commercial data. Platform staff only. Nothing here
-- references development content, by design.
create schema if not exists crm;

create table crm.accounts (
  id              uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations (id) on delete set null, -- set once they are a tenant
  name            text not null,
  kind            text not null,
  city            text,
  relation        text not null default 'prospect' check (relation in ('prospect', 'pilot', 'institutional_licence', 'partner', 'former')),
  created_at      timestamptz not null default now()
);

create table crm.contacts (
  id          uuid primary key default gen_random_uuid(),
  account_id  uuid references crm.accounts (id) on delete set null,
  profile_id  uuid references public.profiles (id) on delete set null, -- if they also have a platform account
  full_name   text not null,
  email       text not null,
  job_title   text,
  category    text not null check (category in ('student', 'young_professional', 'facilitator', 'institution_contact', 'partner')),
  status      text not null default 'lead' check (status in ('lead', 'invited', 'active', 'inactive')),
  locale      text not null default 'nl' check (locale in ('en', 'nl')),
  tags        text[] not null default '{}',
  custom      jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create unique index on crm.contacts (lower(email));
create index on crm.contacts (account_id);

-- Consent is append-only: every grant or withdrawal is its own row (GDPR evidence).
create table crm.consent_events (
  id         bigint generated always as identity primary key,
  contact_id uuid not null references crm.contacts (id) on delete cascade,
  purpose    text not null check (purpose in ('product_updates', 'marketing')),
  granted    boolean not null,
  source     text not null,
  at         timestamptz not null default now()
);
create index on crm.consent_events (contact_id, purpose, at desc);

create table crm.contact_history (
  id         bigint generated always as identity primary key,
  contact_id uuid not null references crm.contacts (id) on delete cascade,
  author_id  uuid references public.profiles (id) on delete set null,
  body       text not null,
  at         timestamptz not null default now()
);
create index on crm.contact_history (contact_id, at desc);

create table crm.pipelines (
  id   uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table crm.pipeline_stages (
  id          uuid primary key default gen_random_uuid(),
  pipeline_id uuid not null references crm.pipelines (id) on delete cascade,
  name        text not null,
  position    smallint not null,
  closes_as   text check (closes_as in ('won', 'lost')),
  unique (pipeline_id, position)
);

create table crm.opportunities (
  id         uuid primary key default gen_random_uuid(),
  stage_id   uuid not null references crm.pipeline_stages (id),
  account_id uuid references crm.accounts (id) on delete set null,
  contact_id uuid references crm.contacts (id) on delete set null,
  title      text not null,
  source     text not null,
  value_eur  numeric(12, 2) not null default 0 check (value_eur >= 0),
  next_step  text,
  owner_id   uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on crm.opportunities (stage_id);
create index on crm.opportunities (account_id);

create table crm.tasks (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  kind           text not null check (kind in ('follow_up', 'meeting', 'task')),
  due_at         timestamptz,
  owner_id       uuid references public.profiles (id) on delete set null,
  account_id     uuid references crm.accounts (id) on delete set null,
  contact_id     uuid references crm.contacts (id) on delete set null,
  opportunity_id uuid references crm.opportunities (id) on delete set null,
  done_at        timestamptz,
  created_at     timestamptz not null default now()
);
create index on crm.tasks (owner_id, due_at);

create table crm.communications (
  id         uuid primary key default gen_random_uuid(),
  contact_id uuid references crm.contacts (id) on delete set null,
  channel    text not null check (channel in ('email', 'announcement')),
  template   text,
  subject    text,
  status     text not null default 'queued' check (status in ('queued', 'sent', 'failed')),
  sent_at    timestamptz,
  created_at timestamptz not null default now()
);

create trigger opportunities_touch before update on crm.opportunities
  for each row execute function public.touch_updated_at();

alter table crm.accounts        enable row level security;
alter table crm.contacts        enable row level security;
alter table crm.consent_events  enable row level security;
alter table crm.contact_history enable row level security;
alter table crm.pipelines       enable row level security;
alter table crm.pipeline_stages enable row level security;
alter table crm.opportunities   enable row level security;
alter table crm.tasks           enable row level security;
alter table crm.communications  enable row level security;

create policy crm_accounts_staff        on crm.accounts        for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_contacts_staff        on crm.contacts        for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_consent_staff_read    on crm.consent_events  for select using (public.is_platform_admin());
create policy crm_consent_staff_insert  on crm.consent_events  for insert with check (public.is_platform_admin());
create policy crm_history_staff         on crm.contact_history for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_pipelines_staff       on crm.pipelines       for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_stages_staff          on crm.pipeline_stages for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_opportunities_staff   on crm.opportunities   for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_tasks_staff           on crm.tasks           for all using (public.is_platform_admin()) with check (public.is_platform_admin());
create policy crm_communications_staff  on crm.communications  for all using (public.is_platform_admin()) with check (public.is_platform_admin());

grant usage on schema crm to authenticated;
grant select, insert, update, delete on all tables in schema crm to authenticated;
grant usage, select on all sequences in schema crm to authenticated;

-- The default pipeline from the product brief.
with p as (insert into crm.pipelines (name) values ('Default') returning id)
insert into crm.pipeline_stages (pipeline_id, name, position, closes_as)
select p.id, s.name, s.position, s.closes_as
from p, (values
  ('New lead', 1, null), ('Contacted', 2, null), ('Qualified', 3, null), ('Meeting', 4, null),
  ('Proposal', 5, null), ('Negotiation', 6, null), ('Won', 7, 'won'), ('Lost', 8, 'lost')
) as s (name, position, closes_as);

-- Supabase schema for HeiTuva organization auth + 5-tier framework
-- Run this in Supabase SQL editor.

create extension if not exists "pgcrypto";

-- Organizations and members
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.organization_memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null,
  role text not null check (role in ('owner', 'admin', 'manager', 'member', 'viewer')),
  user_email text,
  user_full_name text,
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table if not exists public.organization_invites (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  email text not null,
  role text not null check (role in ('owner', 'admin', 'manager', 'member', 'viewer')),
  invited_by uuid not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'revoked')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- Departments, teams, and relationships
create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now(),
  unique (organization_id, name)
);

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now(),
  unique (organization_id, name)
);

create table if not exists public.user_relationships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null,
  relationship_type text not null default 'belongs_to',
  team_id uuid references public.teams(id) on delete set null,
  department_id uuid references public.departments(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 5-tier strategic model
create table if not exists public.strategic_tier_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  tier_id text not null check (tier_id in ('tier1', 'tier2', 'tier3', 'tier4', 'tier5')),
  title text not null,
  description text,
  parent_id uuid references public.strategic_tier_items(id) on delete set null,
  owner_user_id uuid,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_strategic_tier_items_org_tier_sort
  on public.strategic_tier_items (organization_id, tier_id, sort_order);

-- Registration bootstrap RPC used by API
create or replace function public.bootstrap_organization_signup(
  p_user_id uuid,
  p_full_name text,
  p_organization_name text,
  p_organization_slug text,
  p_email text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_org_id uuid;
begin
  insert into public.organizations (name, slug)
  values (p_organization_name, lower(trim(p_organization_slug)))
  on conflict (slug) do update
    set name = excluded.name
  returning id into v_org_id;

  insert into public.organization_memberships (
    organization_id, user_id, role, user_email, user_full_name
  )
  values (v_org_id, p_user_id, 'owner', lower(trim(p_email)), p_full_name)
  on conflict (organization_id, user_id) do update
    set role = excluded.role,
        user_email = excluded.user_email,
        user_full_name = excluded.user_full_name;
end;
$$;

-- Traceability view: Tier 5 -> Tier 1 chain
create or replace view public.v_tier5_traceability as
select
  t5.organization_id,
  t5.id as tier5_id,
  t5.title as tier5_title,
  t4.id as tier4_id,
  t4.title as tier4_title,
  t3.id as tier3_id,
  t3.title as tier3_title,
  t2.id as tier2_id,
  t2.title as tier2_title,
  t1.id as tier1_id,
  t1.title as tier1_title
from public.strategic_tier_items t5
left join public.strategic_tier_items t4 on t4.id = t5.parent_id and t4.tier_id = 'tier4'
left join public.strategic_tier_items t3 on t3.id = t4.parent_id and t3.tier_id = 'tier3'
left join public.strategic_tier_items t2 on t2.id = t3.parent_id and t2.tier_id = 'tier2'
left join public.strategic_tier_items t1 on t1.id = t2.parent_id and t1.tier_id = 'tier1'
where t5.tier_id = 'tier5';


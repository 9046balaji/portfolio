-- Legacy policy remediation migration.
-- Purpose: revoke unrestricted anonymous write access on legacy tables once
-- community_v2 (202612240001_community_v2.sql) and the protected contact
-- Edge Function are approved for production.
--
-- Safe to run regardless of which legacy tables exist. Preserves read-only
-- SELECT on public.projects so the keep-alive health check continues to pass.
-- NEVER apply to production without owner review and backup.

begin;

do $$
declare
  tbl text;
  pol record;
begin
  -- 1. Lock down legacy write-capable tables (revoke anon/authenticated writes).
  foreach tbl in array array[
    'project_views',
    'project_ratings',
    'project_reactions',
    'recruiter_inquiries',
    'guestbook_entries',
    'roadmap_votes',
    'skill_endorsements'
  ]
  loop
    if to_regclass('public.' || tbl) is not null then
      execute format('alter table public.%I enable row level security', tbl);

      -- Drop all existing policies on the legacy table to eliminate permissive
      -- anonymous INSERT/UPDATE/DELETE rules (e.g. WITH CHECK (true)).
      for pol in
        select policyname
        from pg_policies
        where schemaname = 'public' and tablename = tbl
      loop
        execute format('drop policy if exists %I on public.%I', pol.policyname, tbl);
      end loop;

      -- Revoke direct write grants from public/anon/authenticated.
      execute format('revoke insert, update, delete, truncate on public.%I from public, anon, authenticated', tbl);

      -- Recruiter inquiries contain PII: revoke SELECT from public/anon/authenticated too.
      if tbl = 'recruiter_inquiries' then
        execute format('revoke select on public.%I from public, anon, authenticated', tbl);
      end if;

      -- Keep historical read-only policies ONLY on non-PII aggregate tables if desired.
      -- Uncomment below if you still display legacy view/rating counts before switching to v2.
      -- if tbl in ('project_views', 'project_ratings') then
      --   execute format('grant select on public.%I to anon, authenticated', tbl);
      --   execute format('create policy %I on public.%I for select to anon, authenticated using (true)', 'legacy_readonly_' || tbl, tbl);
      -- end if;
    end if;
  end loop;

  -- 2. Keep public.projects strictly read-only for the keep-alive ping and catalog.
  if to_regclass('public.projects') is not null then
    alter table public.projects enable row level security;
    for pol in
      select policyname
      from pg_policies
      where schemaname = 'public' and tablename = 'projects'
    loop
      execute format('drop policy if exists %I on public.projects', pol.policyname);
    end loop;

    revoke insert, update, delete, truncate on public.projects from public, anon, authenticated;
    grant select on public.projects to anon, authenticated;
    create policy projects_public_read on public.projects
      for select to anon, authenticated using (true);
  end if;
end $$;

commit;

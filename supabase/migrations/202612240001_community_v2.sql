-- Isolated v2 proposal. Never apply to production without approval.
-- Existing legacy tables are untouched; the v2 client must be explicitly enabled.
begin;
create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;

create table public.community_feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('rating','reaction','poll','endorsement')),
  subject text not null,
  value text not null,
  created_at timestamptz not null default now(),
  unique (user_id, kind, subject),
  check (
    (kind = 'rating' and subject in ('aura-bank','heartguard-ai','pdf-tools','hospital-management','ml-showcase') and value in ('1','2','3','4','5')) or
    (kind = 'reaction' and subject ~ '^(aura-bank|heartguard-ai|pdf-tools|hospital-management|ml-showcase):(rocket|fire|bulb|docker|heart)$' and value = '1') or
    (kind = 'poll' and subject = 'roadmap' and value in ('eks-karpenter','argocd-gitops','vault-mtls','otel-jaeger','serverless-aws','mlops-kserve')) or
    (kind = 'endorsement' and subject in ('docker','jenkins','aws','terraform','k8s','prometheus','linux','fastapi') and value = '1')
  )
);
create table public.community_guestbook (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  role_badge text not null default 'Visitor' check (char_length(btrim(role_badge)) between 1 and 80),
  message text not null check (char_length(btrim(message)) between 10 and 1000),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.community_inquiries (
  id uuid primary key,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  company text not null check (char_length(company) <= 120),
  role_type text not null check (char_length(role_type) between 1 and 100),
  message text not null check (char_length(btrim(message)) between 10 and 4000),
  delivery_status text not null default 'stored' check (delivery_status in ('stored','emailed','failed')),
  created_at timestamptz not null default now()
);
create table portfolio_private.rate_buckets (
  key text primary key,
  bucket timestamptz not null,
  hits int not null
);

-- Atomic upsert serializes concurrent requests for the same bucket. Exceeding
-- the limit raises inside the write transaction, so the contribution rolls back.
create function portfolio_private.consume_rate(p_key text, p_limit int)
returns void language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  insert into portfolio_private.rate_buckets as r (key,bucket,hits)
    values (p_key,date_trunc('hour',now()),1)
  on conflict (key) do update set
    hits = case when r.bucket = excluded.bucket then r.hits + 1 else 1 end,
    bucket = excluded.bucket
  returning hits into n;
  if n > p_limit then raise exception 'Submission limit reached; try again later' using errcode = 'P0001'; end if;
end $$;
revoke all on function portfolio_private.consume_rate(text,int) from public, anon, authenticated;

create function portfolio_private.limit_community()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or auth.uid() <> new.user_id then
    raise exception 'Authenticated ownership required' using errcode = '42501';
  end if;
  if tg_table_name = 'community_guestbook' then
    perform portfolio_private.consume_rate('guestbook:' || auth.uid()::text, 3);
  else
    perform portfolio_private.consume_rate('feedback:' || auth.uid()::text, 30);
  end if;
  return new;
end $$;
revoke all on function portfolio_private.limit_community() from public, anon, authenticated;
create trigger limit_feedback before insert or update on public.community_feedback
  for each row execute function portfolio_private.limit_community();
create trigger limit_guestbook before insert on public.community_guestbook
  for each row execute function portfolio_private.limit_community();

alter table public.community_feedback enable row level security;
alter table public.community_guestbook enable row level security;
alter table public.community_inquiries enable row level security;
revoke all on public.community_feedback, public.community_guestbook, public.community_inquiries from public, anon, authenticated;
grant select, delete on public.community_feedback to authenticated;
grant insert(user_id,kind,subject,value), update(user_id,kind,subject,value) on public.community_feedback to authenticated;
grant select, delete on public.community_guestbook to authenticated;
-- Approval, identity and timestamps cannot be supplied by visitors.
grant insert(name,role_badge,message) on public.community_guestbook to authenticated;
grant usage, select on sequence public.community_feedback_id_seq, public.community_guestbook_id_seq to authenticated;
create policy feedback_owner on public.community_feedback to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy guestbook_owner on public.community_guestbook for select to authenticated
  using (user_id = (select auth.uid()));
create policy guestbook_insert on public.community_guestbook for insert to authenticated
  with check (user_id = (select auth.uid()) and not approved);
create policy guestbook_delete on public.community_guestbook for delete to authenticated
  using (user_id = (select auth.uid()));

-- Owner-executed views intentionally expose only approved text / aggregates.
-- No user IDs or inquiry fields are exposed in these views.
create view public.community_counts as
  select kind,subject,value,count(*)::int as count from public.community_feedback group by kind,subject,value;
create view public.community_public_guestbook as
  select id,name,role_badge,message,created_at from public.community_guestbook where approved;
revoke all on public.community_counts, public.community_public_guestbook from public, anon, authenticated;
grant select on public.community_counts, public.community_public_guestbook to anon, authenticated;
grant all on public.community_inquiries to service_role;
grant all on public.community_feedback, public.community_guestbook to service_role;
grant usage, select on sequence public.community_feedback_id_seq, public.community_guestbook_id_seq to service_role;

-- Only the protected contact Edge Function may consume anonymous rate buckets.
-- The fingerprint must be made by the edge from verified CAPTCHA + trusted IP.
create function public.contact_rate(p_key text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_key !~ '^[a-f0-9]{64}$' then raise exception 'Invalid fingerprint'; end if;
  perform portfolio_private.consume_rate('contact:' || p_key, 3);
end $$;
revoke all on function public.contact_rate(text) from public, anon, authenticated;
grant execute on function public.contact_rate(text) to service_role;
commit;

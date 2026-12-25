# Production Deployment & Verification Runbook

This runbook moves the portfolio from legacy local-only checks to a hardened, live Supabase backend. Perform these steps only after reviewing [`COMMUNITY-OPERATING-POLICY.md`](./COMMUNITY-OPERATING-POLICY.md) and approving production changes.

---

## 1. Pre-flight: Inspect Live Policies (Read-Only)

Run this in the Supabase SQL Editor (Project `dhlioibochtlauvxfhwx`) before applying any migration:

```sql
select schemaname, tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;
```

Back up existing legacy rows if you want to retain them:

```sql
select table_name, (xpath('/row/cnt/text()', query_to_xml(format('select count(*) as cnt from %I.%I', table_schema, table_name), false, true, '')))[1]::text::int as row_count
from information_schema.tables
where table_schema = 'public' and table_type = 'BASE TABLE'
order by table_name;
```

---

## 2. Apply Migrations (Requires Approval)

1. Authenticate and link the Supabase CLI:
   ```bash
   npx supabase login
   npx supabase link --project-ref dhlioibochtlauvxfhwx
   ```
2. Preview pending migrations:
   ```bash
   npx supabase db push --dry-run
   ```
3. Apply:
   - `202612240001_community_v2.sql` (isolated authenticated community tables, RLS, views, rate buckets, `contact_rate` RPC)
   - `202612250001_remediate_legacy_policies.sql` (revokes anonymous writes on legacy tables; keeps `projects` read-only for keep-alive)
   ```bash
   npx supabase db push
   ```
   *(Or paste each migration file in order into the Supabase SQL Editor.)*

---

## 3. Configure Secrets & Deploy the Contact Edge Function

1. Create a Cloudflare Turnstile widget (Managed mode) allowlisting:
   - `portfolio-sable-tau-b7ysjwnjns.vercel.app`
   - Any custom domain you attach
   - (Optional for local preview) `127.0.0.1`
2. Optional email notifications via [Resend](https://resend.com):
   - Create a Resend API key (`re_...`)
   - Verify your sender domain (or use `onboarding@resend.dev` solely for initial testing to your own account email)
3. Set server-only Edge Function secrets (never prefix with `NEXT_PUBLIC_`):
   ```bash
   npx supabase secrets set \
     SUPABASE_URL="https://dhlioibochtlauvxfhwx.supabase.co" \
     SUPABASE_SERVICE_ROLE_KEY="<service_role_key>" \
     TURNSTILE_SECRET_KEY="<turnstile_secret_key>" \
     ALLOWED_ORIGINS="https://portfolio-sable-tau-b7ysjwnjns.vercel.app" \
     TRUSTED_IP_HEADER="cf-connecting-ip" \
     RESEND_API_KEY="<resend_api_key_optional>" \
     CONTACT_EMAIL_FROM="Portfolio <contact@your-verified-domain.com>" \
     CONTACT_EMAIL_TO="your-inbox@example.com"
   ```
   > **Note on `TRUSTED_IP_HEADER`:** On standard `*.supabase.co` domains, Cloudflare sits in front of the Edge gateway and overwrites `cf-connecting-ip`. Verify the header value on your deployed function before relying on IP rate limiting. Leave `TRUSTED_IP_HEADER` unset to fail closed if using a custom proxy that does not guarantee overwriting it.
4. Deploy the function:
   ```bash
   npx supabase functions deploy contact --no-verify-jwt
   ```
   *(`--no-verify-jwt` allows unauthenticated visitors to POST inquiries; origin, body limits, Turnstile verification, and atomic IP rate limiting enforce protection.)*

---

## 4. Configure Frontend & GitHub Actions Secrets

**Vercel environment variables (build-time):**
- `NEXT_PUBLIC_SUPABASE_URL` = `https://dhlioibochtlauvxfhwx.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `<anon_or_publishable_key>` (never `service_role`)
- `NEXT_PUBLIC_COMMUNITY_V2` = `true` (only after approving [`COMMUNITY-OPERATING-POLICY.md`](./COMMUNITY-OPERATING-POLICY.md))
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = `<turnstile_site_key>`

**GitHub repository secrets (Settings → Secrets and variables → Actions):**
- `NEXT_PUBLIC_SUPABASE_URL` (used by `.github/workflows/supabase-keepalive.yml`)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (used by `.github/workflows/supabase-keepalive.yml`)

---

## 5. Post-Deployment Smoke Verification

1. Confirm unauthenticated `INSERT` into `project_ratings`, `community_feedback`, `community_guestbook`, and `community_inquiries` all return `401`/`403`.
2. Confirm `GET /rest/v1/community_counts` and `GET /rest/v1/community_public_guestbook` return `200` with no `user_id` or email columns.
3. Submit one test inquiry from the live site with real Turnstile; confirm:
   - Row appears in `public.community_inquiries`
   - `delivery_status` is `'emailed'` (if Resend configured) or `'stored'` (if not)
   - Submitting 4+ times within an hour from the same IP returns `429`.
4. Trigger **GitHub Actions → Supabase Keep-Alive → Run workflow** once and verify green status.
5. Run `npm run qa:hosted` locally to confirm security headers, OG tags, `robots.txt`, `sitemap.xml`, and all routes return `200`.

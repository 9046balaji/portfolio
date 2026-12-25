# Community Operating Policy (Proposal for Owner Approval)

> **Status:** Ready-to-approve defaults. Do **not** set `NEXT_PUBLIC_COMMUNITY_V2=true` in production until you review and approve the decisions below.

## 1. Account Registration & Recovery
- **Auth method:** Standard Supabase Auth email/password (or email magic link / OTP) with **Confirm Email enabled**.
- **Anonymous Auth:** **Disabled.** Never enable anonymous Auth as an anti-duplicate mechanism.
- **Recovery:** Supabase Auth built-in password reset email with your production site URL (`https://portfolio-sable-tau-b7ysjwnjns.vercel.app`) allowlisted under **Authentication → URL Configuration**.
- **Account deletion:** Visitors can delete their own guestbook entries and feedback directly via the API/UI. Full account deletion requests go to `balajikonda9046@gmail.com` and delete the user in Supabase Auth (cascades to `community_feedback` and `community_guestbook`).

## 2. Rate Limits & Abuse Controls
- **Guestbook submissions:** `3` per account per hour (`limit_guestbook` trigger).
- **Feedback (ratings, reactions, poll, endorsements):** `30` trigger invocations per account per hour (`limit_feedback` trigger).
- **Contact inquiries:** `3` per hashed IP (`SHA-256(TURNSTILE_SECRET_KEY + ':' + ip)`) per hour via `public.contact_rate`, plus Cloudflare Turnstile verification (`action: "portfolio-contact"`, hostname check, `idempotency_key`, `remoteip`).
- **Auth endpoints:** Keep Supabase Auth built-in rate limits enabled in **Authentication → Rate Limits**.

## 3. Guestbook Moderation Workflow
- **Default state:** Every new entry starts with `approved = false`. Visitors can see only their own pending entries; the public view (`community_public_guestbook`) exposes only `approved = true` rows with no `user_id`.
- **Owner responsibility:** Review pending entries manually in the Supabase SQL Editor (recommended cadence: weekly, or whenever notified).

```sql
-- Review pending guestbook entries
select id, name, role_badge, message, created_at
from public.community_guestbook
where not approved
order by created_at asc;

-- Approve a specific entry
update public.community_guestbook set approved = true where id = <ENTRY_ID>;

-- Delete spam or rejected entry
delete from public.community_guestbook where id = <ENTRY_ID>;
```

## 4. Data Retention & Cleanup Schedule

| Data | Recommended Retention | Rationale |
| --- | --- | --- |
| `portfolio_private.rate_buckets` | **7 days** | Only hourly buckets are needed for limiting |
| `public.community_guestbook` (`approved = false`) | **30 days** | Auto-prune stale unapproved/spam submissions |
| `public.community_inquiries` | **180 days** | Minimize stored personal contact information |
| `public.community_feedback` & approved guestbook | **Indefinite (until user deletes)** | Public portfolio engagement history |

Optional cleanup SQL (run monthly in SQL Editor or schedule with `pg_cron`):

```sql
delete from portfolio_private.rate_buckets where bucket < now() - interval '7 days';
delete from public.community_guestbook where not approved and created_at < now() - interval '30 days';
delete from public.community_inquiries where created_at < now() - interval '180 days';
```

## 5. Contact Privacy & Delivery Disclosure
- Inquiries are stored in `public.community_inquiries` (RLS enabled; accessible only to `service_role` and owner dashboard).
- When `RESEND_API_KEY`, `CONTACT_EMAIL_FROM`, and `CONTACT_EMAIL_TO` are configured, inquiries trigger an email notification and update `delivery_status` to `'emailed'` (or `'failed'` if Resend rejects).
- When email env vars are unset, the UI accurately displays: *"Inquiry saved. Email delivery is not confirmed."*

## 6. Owner Sign-Off Checklist
- [ ] Approve registration/recovery settings in Supabase Auth
- [ ] Confirm moderation cadence (e.g., weekly review in SQL Editor)
- [ ] Confirm retention windows (7d / 30d / 180d) or adjust above
- [ ] Decide whether to enable Resend email notifications or stay storage-only
- [ ] Approve switching `NEXT_PUBLIC_COMMUNITY_V2=true` in Vercel

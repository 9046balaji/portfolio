# Portfolio completion checklist

## Current local state — 24 December 2026

This is the master checklist. Historical checks in the audit/continuation describe earlier revisions. No commit, push, deployment, production SQL or real third-party message was performed. Existing website images and all implementation are retained. The owner authorized removal of only this task's Docker test resources and generated QA output.

| Priority / requirement | Acceptance and evidence | Status |
| --- | --- | --- |
| P0 Preserve design, images and existing work | Existing palette, typography, section order and images retained; Timetable first, Aura Bank second; 15 projects / six studies / 17 credential entries | PASS |
| P0 Isolated community backend | 15 actual local Auth/PostgREST/PostgreSQL groups and 5 two-account browser groups passed; authenticated ownership, moderation, shared state, constraints and abuse checks | PASS locally |
| P0 Contact handler | 5 handler groups passed; actual local inquiry storage tested; CAPTCHA upstream injected; receipt explicitly says stored, not emailed | PASS for local storage; live delivery BLOCKED |
| P0 Production backend adoption | Correct hosted endpoint, reviewed legacy-policy remediation, protected function deployment, real CAPTCHA/proxy verification, auth/moderation/retention decisions | BLOCKED |
| P1 Mobile performance | Three cold mobile runs >=95 and LCP <2.5s | FAIL; see measured results in audit |
| P1 Default responsive regression | Seven routes × 11 widths × two themes = 154 no-overflow checks; 32 regression groups; 14 default axe scans with zero violations | PASS |
| P1 Every project section | 26 selections across six studies × 11 widths × two themes = 572 layout checks, 104 axe scans; final HeartGuard/PDF fixes rechecked in 198 states / 36 scans, zero violations | PASS |
| P1 Visual review | Actual project-panel captures inspected in both themes at 390/1366px; new timetable default captures reviewed at all 11 widths; earlier valid default matrix reused; achievement after-images inspected | PASS for stated coverage; not every possible visual state |
| P1 Early interaction / project collection | First clicks passed with 250ms script delivery delay; all 15 cards checked at 320/390/768/1366px, including mobile disclosures | PASS |
| P1 Keyboard, dialogs and zoom | 14 route/width traversals, 637 focus stops, no missing outlines/obscured focus; 17 credential previews, three academic dialogs and all five achievement images; actual Chrome 200%/400% zoom verified via DPR/viewport ratios | PASS for stated workflows |
| P1 Assistive technology / actual Safari | Representative screen-reader execution and actual Safari require available tools/platform | BLOCKED; no certification claimed |
| P1 Project / credential evidence | Available source and supplied images reviewed, unsupported guarantees qualified; issuer authentication and underlying application runtime acceptance remain unverified | PARTIAL |
| P1 Public assets / privacy | 30 assets export byte-identically and download successfully; all images retained; résumé URI repaired without changing its visible page | PASS for retention and local review |
| P1 Optional private academic redactions | Public originals retained by owner decision; separate private redacted alternatives were not prepared | NOT COMPLETED; optional owner review, not silently replaced |
| P2 SEO / security / maintenance | Metadata, sitemap, robots, 404, key guard, baseline host headers, lint, TypeScript, build and dependency audit; deployed headers / hosted CI remain unverified | PASS locally; hosted checks BLOCKED |
| P2 Cleanup | Remove only task-owned Docker resources, raw QA files, local credentials and temporary QA packages; preserve source, images and pre-existing evidence | PASS; verified file-by-file cleanup |
| Release | No publishing requested; mobile target and production acceptance unresolved | BLOCKED |

## Exact external inputs still needed

- A working Supabase project endpoint and authorized administrative access for policy/deployment review. The configured hostname returned DNS ENOTFOUND. No endpoint was guessed and no production settings were changed.
- Approval of the v2 account/community model before production adoption, and decisions on account registration/recovery, moderation, retention and an email transport/recipient if email notifications are required.
- Real Turnstile keys and verification that the gateway overwrites the trusted IP header. Local tests do not establish these properties.
- Actual Safari and a representative screen reader. Chromium, Firefox and WebKit checks are not Safari or assistive-technology certification.
- Independent issuer/participant verification where available. LinkedIn returned 999, LeetCode 403 and the hidden timetable repository URL 404; these are unverified, not successful checks.

Reproduce checks using package.json's qa commands. The owner requested deleting generated QA output after review, so exact summaries remain in PORTFOLIO-AUDIT.md rather than retaining raw screenshots/reports. Future runs recreate ignored evidence directories. Do not mark performance or production adoption complete from local UI checks.

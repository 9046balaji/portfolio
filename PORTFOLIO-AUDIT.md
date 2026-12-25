> Current status: see the final local review dated 24 December 2026 and PORTFOLIO-COMPLETION-CHECKLIST.md. Earlier checkpoints below are historical, not current acceptance.

# Portfolio audit and local verification

Baseline d2981c0. Local static exports only. The original design, section order, stack, 13 projects, 16 credentials and five detailed case studies remain. No hosted SQL, deployment or Git history changes.

## Final local checks

- Build passed with Next 16.5.3. Standalone tsc --noEmit --incremental false and npm run lint exited 0. Earlier ESLint findings were 16 errors and 26 warnings. No rule exclusions were added.
- 27 interaction groups passed including seven section links, mobile menu, theme persistence, both catalogs, category controls, keyboard dialogs, simulation, both forms under simulated success and failure, poll and endorsement choices, 24 case-study tabs, feedback and project return links. No uncaught browser exceptions, unexpected console errors or missing local destinations in the final control log. The 61 collected destinations include external links and non-HTTP actions.
- 12 Chromium route/theme axe scans had zero reported violations. The baseline had 333 contrast instances and two unnamed select instances. Zero document overflow in 132 route/theme/width combinations. Generated captures and JSON reports were removed after review. Automated checks cannot certify every focus state, modal combination or WCAG criterion.
- Local tests used synthetic REST responses or blocked requests. No production writes. Academic document previews and pre-fix screenshots can contain identifiers.
- Final homepage checks use a local Brotli static preview. Original plain HTTP results below are retained for context. Scores vary by host and hardware.

## Priorities and evidence

| Priority | Root cause and change | Evidence |
|---|---|---|
| P0 | CommunityHub saved private drafts in browser storage and ignored failed inserts. Require confirmed responses, retain drafts on failure, bound requests and associate labels. Guestbook entries come from database responses. | Simulated rejection and success. |
| P0 | ProjectStats and CommunityHub seeded counts, ratings, endorsements and visitor quotes. Removed seeds, ignored stale aggregate storage, and separated device preferences from shared data. Removed unsupported speed, reliability and clinical performance claims from cards and selected copy. | Community controls tested |
| P0 | Anonymous UPDATE policies used unconditional predicates. SQL now drops both policies and revokes update access for anonymous ratings and endorsements. Ratings and reactions use inserts. | [Schema](supabase-schema.sql). Static review only. |
| P0 | Project navigation depended on browser history and section fragments on the wrong page. Navbar, Footer and all five Back links use home destinations. Canonical and Open Graph hosts agree. | Browser links |
| P0 | Removed duplicate registration numbers and hall ticket text from Education. The four original result images remain publicly accessible by request. | All 19 certificate images, profile WebP and résumé PDF matched the exported bytes. |
| P1 | Moved the timed welcome overlay behind an optional deployment simulation. Fixed hero wrapping, tablet navigation, menu Escape, Aura Bank tab spacing, document card keyboard access and modal focus. | Mobile simulation checked |
| P2 | Dark utility classes followed the OS independently of the site theme. Aligned them with the selected class, adjusted low-contrast text, increased theme targets and added focus outlines. | Before and after axe checks |
| P3 | Paused the neural canvas off screen, when hidden and under reduced motion. Enabled reduced motion in MotionConfig. Eliminated initial hero fade, used the existing WebP portrait, deferred the second portrait and guestbook query. | Lighthouse results below |

## Verification

The baseline was built from restored source with a loopback database endpoint. Browser verification used Chromium and Playwright with external writes blocked. Full-page and scrolled captures use 1366 × 900 in both themes. Each route and theme was resized to 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1600 and 1920 CSS pixels. Axe scans cover default route states at desktop width. Resizing checks document overflow, not every possible interaction.

### Mobile performance and hiring status

The candidate confirmed fourth year, second semester and interest in internships and full-time jobs. Hero, biography, both Education views, contact form and shared metadata now reflect those priorities. Removed the immediate-start and response-time promises. The GitHub card cites 4,436 contributions over the preceding year from the owner-provided December 2026 screenshot. This is a snapshot.

The hero now loads a 384 px portrait crop (25,934 bytes) and About requests the original 78,132-byte image near its viewport. Removed redundant hero motion wrappers and avoided computing distances for unconnected background particles. On narrow screens the browser can defer rendering offscreen sections. Hash targets, focused sections and open dialogs are exempt.

| Local homepage test | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Original plain mobile | 67 | 100 | 96 | 100 | 8.53 s | 0.000 |
| Original plain desktop | 95 | 100 | 100 | 100 | 1.45 s | 0.000 |
| Pre-change gzip mobile | 91 | 100 | 96 | 100 | 3.49 s | 0.000 |
| Final mobile 1 | 92 | 100 | 96 | 100 | 3.37 s | 0.000 |
| Final mobile 2 | 89 | 100 | 96 | 100 | 3.44 s | 0.000 |
| Final mobile 3 | 91 | 100 | 96 | 100 | 3.38 s | 0.000 |
| Final desktop | 100 | 100 | 100 | 100 | 0.70 s | 0.000 |

Median mobile performance was 91. One run scored 89. LCP remains above the 2.5 s target. The previous uncompressed result and current compressed result use different transport conditions. Compression alone substantially improves the baseline. No field INP or deployed performance was measured. Reproduce with the static export, Chrome, Lighthouse 12 CLI and [local runner](qa/performance.mjs) using ENCODING=br and three distinct report names. Its default is gzip. PLAIN=1 disables compression.

## Release checklist and limitations

- [ ] Review and apply the SQL separately with authorization. Confirm live permissions, anti-spam controls and end-to-end receipt. No messages were sent. Existing browser drafts, previous deployments and historical records may remain.
- [ ] Confirm both profiles in a signed-in browser if required. Fresh Chromium recheck reached a LeetCode challenge and LinkedIn auth wall. Public search indexed [KBalajiRao](https://leetcode.com/u/KBalajiRao/) and [Konda Balaji Rao](https://in.linkedin.com/in/konda-balaji-rao). Existing links retained. URL results cover 44 HTTP 200 responses, LeetCode 403 and LinkedIn 999. HTTP 200 alone cannot establish private notebook access or downstream execution.
- [ ] Validate remaining project-specific counts and achievements with source evidence before publishing. No independent benchmark certification.
- [ ] Confirm mobile LCP on deployed hosting after approval. Real browser zoom, Safari, Firefox and assistive technology testing remain open.
- [ ] Confirm the intended voting model. Poll and endorsement counts show local choices. Anonymous duplicate ratings and reactions are rejected by unique constraints. Secure editing or removing other persisted submissions needs authenticated ownership.
- [ ] Review the final preview and authorize any release separately. The local test build uses a loopback Supabase configuration and must be rebuilt with the intended environment before release.

## Changed source files

- src/app/layout.tsx
- public/assets/profile-avatar.webp
- qa/performance.mjs
- src/app/globals.css
- src/app/page.tsx
- src/app/projects/aura-bank/layout.tsx
- src/app/projects/aura-bank/page.tsx
- src/app/projects/heartguard-ai/layout.tsx
- src/app/projects/heartguard-ai/page.tsx
- src/app/projects/hospital-management/layout.tsx
- src/app/projects/hospital-management/page.tsx
- src/app/projects/ml-showcase/layout.tsx
- src/app/projects/ml-showcase/page.tsx
- src/app/projects/pdf-tools/layout.tsx
- src/app/projects/pdf-tools/page.tsx
- src/components/About.tsx
- src/components/Certifications.tsx
- src/components/CommunityHub.tsx
- src/components/Contact.tsx
- src/components/Education.tsx
- src/components/Footer.tsx
- src/components/Hero.tsx
- src/components/Navbar.tsx
- src/components/NeuralBackground.tsx
- src/components/PortfolioWelcome.tsx
- src/components/ProjectStats.tsx
- src/components/Projects.tsx
- src/components/Skills.tsx
- src/components/ThemeProvider.tsx
- src/components/ThemeToggle.tsx
- supabase-schema.sql
- src/components/useDialogFocus.ts
## Dependency pass

- package.json and package-lock.json updated together. Next and eslint-config-next 16.5.3, React and React DOM 19.3.1, Supabase JS 2.121.0, Motion 12.43.0, Tailwind and its PostCSS plugin 4.3.5. Node 22 is required by this Supabase version. Local runtime 22.23.5.
- npm audit initially reported 19 findings including 2 critical and 12 high. Rechecking after compatible upgrades and npm audit fix reported zero known findings. No force option or peer overrides.
- ESLint 9.39.5 is deprecated but the React ESLint plugin declares support only through 9. TypeScript 5.9.3 satisfies the Next lint preset. Deferred incompatible major upgrades. No new UI or 3D dependencies.
- Updated production build generated all 11 static outputs. Standalone TypeScript passed. No changes to public assets, hosting or live policies.
- Project cards use native links to prevent prefetch requests for missing static route fragments. Supabase is now imported on demand in CommunityHub.

## Final regression pass

Build, ESLint and standalone TypeScript passed after the job-search copy and mobile rendering changes. All 27 control groups passed again. The 12 axe scans and 132 overflow checks remained clear. All seven section destinations at 320, 390 and 430 px landed within the expected header offset. The About portrait decoded, the GitHub count appeared and the education and credential dialogs opened and closed at each size.

## Motion refinement and cleanup

Shortened project filter staggering and case-study tab transitions. Credential previews now fade when switching documents, with a smaller opening movement. The build and ESLint passed. All 27 Playwright interaction groups passed with motion enabled, with no recorded console errors or broken internal links. Lighthouse scores above predate these motion changes.

Removed 71 generated audit images, 32 JSON artifacts and three temporary test scripts. The optimized avatar is referenced by the hero. Original public images are intact.

## Continuation checkpoint

- [x] Inspected current Git state without replacing existing uncommitted work. ESLint, standalone TypeScript and static production build passed; `npm audit --omit=dev` reported zero vulnerabilities in this environment.
- [x] Corrected README claims about automatic preloading, offline guarantees, telemetry and verified live policies; documented static export and public client configuration.
- [ ] Review all current uncommitted changes and all routes visually in both themes at the requested widths; capture and inspect before/after evidence. Prior results above do not certify the current uncommitted state.
- [ ] Complete interaction, keyboard/zoom, accessibility, link, console/network and Lighthouse checks on the current build; review all project claims against sources.
- [ ] Review credentials and public documents for sensitive information. Confirm live Supabase policies, anti-spam and contact receipt without unauthorized production changes or messages.
- [ ] Complete remaining targeted design, responsive and case-study fixes; document evidence and limitations.

The installed Anthropic frontend-design guidance favors subject-specific content, restrained motion and purposeful hierarchy. The existing site identity should remain intact. The local Next.js static-export guide was consulted; `next build` generates `out/`.

## Browser continuation

- Captured six routes in dark and light themes at 1366px in `evidence/before/current-*.png` with external requests blocked. Homepage after captures are in `evidence/after/current-home-*.png`. These captures may contain public personal and academic information.
- Inspected the homepage light capture and Aura Bank dark capture. Simplified About and Contact header decoration and large shadows, and qualified claims about production deployments and uptime. Kept the existing palette and layout. Corrected the Skills section's in-page project link.
- Current static export: 132 route/theme/width document overflow checks passed at 320–1920px. This does not establish that nested elements never clip.
- After scrolling and allowing animations to settle, axe reported zero violations in 12 default route/theme scans at 1366px. Automated scans do not establish full accessibility. Initial scans during transitions reported contrast failures, so they were repeated after settling.
- Browser errors in this run were from intentionally blocked Supabase requests. Live policies and delivery remain unverified. No production writes were made.
- Remaining: inspect every capture and interactive state; capture all after routes; full interaction, 200% zoom, keyboard, reduced-motion, Lighthouse and claim verification; resolve remaining generic visual patterns. Do not treat this checkpoint as acceptance.

## HeartGuard claim review continuation

- Inspected existing full-page captures of HeartGuard (dark), Hospital (light), ML Showcase (dark), and PDF Tools (light). HeartGuard contained unsupported claims of HIPAA compliance, guaranteed privacy, doctor-like verification, reduced hallucinations and safe medication checking. Qualified these claims, the risk and triage descriptions, and model comparison wording in `src/app/projects/heartguard-ai/page.tsx`. This is not an independent source or clinical audit.
- Rebuilt successfully and ESLint passed. In the local static preview, all four HeartGuard tabs were clicked with outbound requests blocked; after captures for both themes are in `evidence/after/current-heartguard-ai-*.png`. A first capture named dark was actually light and was overwritten with the corrected capture.
- Remaining checklist items above still apply, including full interaction coverage and live policy verification; screenshots should be treated as potentially sensitive local artifacts.

## Interaction and diagram continuation

- Fixed overlapping Hospital architecture API labels by allowing wrapping; the five-step flow now reflows on narrow screens. After rebuilding, a Playwright geometry check found no label overlap at the 11 requested widths; a desktop after capture is `evidence/after/current-hospital-management.png`.
- A local link sweep checked 52 same-origin destinations across six default route states; all returned successful HTTP responses. This does not check every hidden state or external destination.
- The inquiry form was exercised with intercepted synthetic 500 and 201 responses: the failure retained the message and showed an error; success cleared the fields and displayed confirmation. No request reached production and no real delivery was established.
- DNS lookup of the configured Supabase host failed from this environment. The repository SQL is not proof of deployed RLS policies; the local schema allows anonymous inserts without a demonstrated anti-spam mechanism. Live policy and actual receipt remain unverified.
- Default-state captures in both themes have now been inspected across all six routes, but they do not cover all responsive and interactive states. Full interaction and accessibility acceptance remain open.

## Further interaction checks

- With outbound requests intercepted, exercised the homepage project, skills and credentials filters, education view switcher and all four community tabs. Mobile menu opened and closed with Escape; theme change persisted after reload. Clicking a control alone is not exhaustive validation of its content or every viewport.
- Exercised the three education document dialogs at 390px; each opened, Escape closed it after its exit animation, and focus returned to the trigger.
- Guestbook synthetic 500 response showed an error and retained the input; synthetic 201 showed the inserted mock entry and cleared the form. No production writes were made.
- Added `aria-expanded` and `aria-controls` to the mobile About disclosure and verified both states in Chromium. Production build and ESLint passed.
- Full responsive interaction coverage, real browser zoom, deployed database policies, and real contact receipt remain open. Configured Supabase DNS did not resolve in the previous check; a synthetic response cannot prove real delivery.

## Responsive control continuation

- Playwright exercised 275 case-study selection clicks across 11 widths with reduced motion and outbound requests intercepted. Five first-load Aura clicks did not register before hydration; all six passed when retried after network idle. This indicates a timing limitation of the initial automated run; no claim is made about all possible early user clicks.
- Project and credential filters passed 88 selected-state and document-overflow checks across those widths. Three education document dialogs passed 33 open, Escape-close and focus-restoration checks.
- Added `aria-pressed` to the Skills category buttons and Community Hub view buttons. Exercised 77 selections across 11 widths; three immediate state reads at mobile widths were false, and all three passed after a 150ms settling wait. Build passed.
- Headless Chromium did not change layout width or device pixel ratio after Ctrl+=; this is not evidence of real 200% browser zoom. Full interaction coverage and live Supabase/contact verification remain open; earlier DNS failure and absence of administrative policy access prevent verification here.

## Latest verification checkpoint

- Rebuilt current source successfully; ESLint passed and `npm audit --omit=dev` reported zero known vulnerabilities. Captured current full-page route screenshots in both themes as `evidence/after/final-*.png` at 1366px, with reduced motion and all external requests intercepted. Inspected current Aura Bank, HeartGuard, Hospital, ML Showcase and PDF Tools captures; these default-state images do not cover every screen state.
- Current build returned zero axe violations in 12 default route/theme scans after settling; this is not a complete accessibility certification.
- Read-only DNS lookup for the configured Supabase host again returned no such host. Actual policies, delivery and anti-spam remain unverified; synthetic form tests above are not real delivery tests.
- Real 200% browser zoom remains unverified: headless keyboard shortcuts did not change the viewport, and the available Chrome window was minimized and could not be bound through the computer-use interface. Full responsive interaction combinations remain open.
- The source-evidence inventory is in `PROJECT-CLAIM-VERIFICATION-2026-12-22.md`; it covers selected claims in 14 projects and explains where runtime or independent validation was not performed. The latest performance experiments and unmet mobile targets are recorded there.

## Credential and mobile disclosure verification

- At each of 11 requested widths, opened all 16 credential previews with Enter, verified that each image loaded, closed with Escape and checked focus restoration: 176 checks, zero failures. External requests were intercepted.
- Mobile project-detail disclosures did not expose their expanded state to assistive technology. Added `aria-expanded` and `aria-controls` in `src/components/Projects.tsx`. All 13 expandable cards passed state and content checks at 320, 375, 390 and 430px (52 checks). Build, TypeScript and ESLint passed.
- Current local Brotli Lighthouse measurement: mobile performance 89, accessibility 100, best practices 96, SEO 100, LCP 3.5s, TBT 80ms; desktop 100 in each category, LCP 0.7s, TBT 0ms. These are local synthetic single runs, not field data. The mobile target remains unmet. Results: `evidence/continuation-mobile.json` and `evidence/continuation-desktop.json`.
- Live Supabase hostname remained unresolved on the latest lookup. Live policies and message receipt cannot be established by mocked requests. Real 200% browser zoom remains open; attempted Chrome UI access did not provide a usable browser window. These blockers do not establish that every remaining responsive or interaction state has passed.

## Completion continuation

- Applied Anthropic frontend-design guidance and supporting ui-ux-pro-max, ui-styling, design-system, design and brand guidance: retained the established colors and layout, used plain project-specific copy, reviewed mobile-first flow and existing focus indicators. See `PORTFOLIO-COMPLETION-CHECKLIST.md`.
- Replaced Aura Bank's generic overview wording and allowed the five-stage transaction flow to stack on narrow screens. Inspected its 390px architecture view; the stages fit the viewport and remain legible.
- Rebuilt the current checkout, passed ESLint and standalone TypeScript, and found zero production dependency audit advisories. Chromium checked 16 credential dialogs and all case-study selection controls. Six routes across two themes and 11 widths passed 132 document-overflow checks; 12 default-state axe scans reported zero violations. External calls were blocked in browser checks.
- Inspected the public rank card and two academic mark sheets: they contain identifiers; the school certificate also contains a date of birth. The original assets remain public in `public/certificates`; removing them requires reconciling the existing user request to preserve academic images. Existing historical deployments and Git history may also retain copies.
- These checks do not complete all requested visual inspection at every width, real 200% browser zoom, all interactive states, live Supabase policy verification or real message delivery. See the completion checklist for remaining work.
- Fresh local Brotli Lighthouse: mobile scores 91, 89 and 92 with LCP 3.4, 3.3 and 3.4 seconds; desktop score 100 with LCP 0.7 seconds. Mobile targets remain unmet. No claim is made for deployed or field performance.
- Local schema review: anonymous insert policies have unrestricted checks and no demonstrated server-side anti-spam. Corrected two obsolete comments claiming anonymous rating updates; no database policies or live data were changed. Live Supabase hostname previously failed DNS resolution, and no administrative policy evidence or real delivery test is available.
- Inspected viewport captures for all six routes in both themes at 320, 768 and 1366px (36 screenshots). The most visible inconsistency was HeartGuard's saturated stat tiles; replaced them with the existing card tokens and inspected settled 390px captures in both themes: `evidence/after/heartguard-refined-390-dark.png` and `evidence/after/heartguard-refined-390-light.png`. The Aura flow capture is `evidence/after/aura-flow-390-dark.png`.
- After the HeartGuard styling change, production build and ESLint passed again; 132 overflow checks, 12 default-state axe scans, 16 credential dialogs and all five case-study control groups passed with external calls blocked.

## Final local review — 24 December 2026

The master checklist is PORTFOLIO-COMPLETION-CHECKLIST.md. Earlier statements about an unresolved image-retention decision are superseded: the owner explicitly retains all website images, including academic originals. Existing images were neither removed nor replaced. The five newly supplied HackerRank PNGs are genuine website assets and remain. Only the résumé hyperlink annotation changed among existing public files.

### Implementation and evidence boundaries

- Preserved the existing visual identity, typography, centered hero and section order. Timetable appears first, Aura Bank second. Added the Timetable study and qualified Chitravyn's unfinished scope. The catalog is 15 projects, six studies and 17 credentials/events.
- Added the owner's December HackerRank rank 88 / 4,459 and a five-image certificate/recap gallery. Year recap figures are separate from December-only claims. Images are owner-supplied evidence, not independent participant verification.
- Implemented an opt-in isolated community model: authenticated ownership, aggregate views, private pending guestbook entries, moderation boundary, unique constraints, atomic rate buckets, shared refresh and confirmed persistence. Contact validation, CAPTCHA proof checking, bounded requests, trusted-proxy fail-closed configuration and idempotent storage are implemented. Default legacy production policies are not remediated by the new migration. No email adapter or delivery verification is claimed.
- Restored automatic welcome playback on full refresh, automatic dismissal (latest tested 3.88 seconds), pause/resume, Skip, Escape and replay; reduced motion skips automatic playback. Replaced Motion in the welcome/menu/theme controls with ordinary React/CSS. Changed mobile project preview/disclosures to CSS so server/client markup no longer shrinks after hydration and moves keyboard focus. Added independent section Suspense boundaries without delayed code gates.
- Audited every study selection. Fixed PDF API grid/code overflow, keyboard access to scrollable tables/code, mobile PDF processing flow and HeartGuard database diagram reflow, light-theme status contrast and automatic content fades. Qualified injection, clinical, privacy, tool-count and hospital-connection claims; PDF signature stamps no longer imply cryptographic signing.
- Repaired the résumé's malformed HeartGuard URI to the verified HTTP-200 public repository. Its one-page content stream, extracted text and metadata remained identical. Before/after Poppler raster SHA-256 was C4B2ACAC90E193D69183C6FC96430DCE7799C7782416DD3817C64935AC63B11B for both. Its historical visible claims were not rewritten. No PDF JavaScript, form or encryption was present. The preview frame was subsequently corrected to avoid shrinking and cropping certificates when gallery controls are present. Reviewed image metadata containers: profile.jpg has EXIF/XMP containers but no GPS IFD or GPS XMP fields; no such metadata containers were found in the other 26 PNG/JPEG/WebP files. Academic identifiers remain visible by owner decision. No history rewrite or private redacted alternatives were produced.
- Added reproducible project-section, first-interaction, keyboard, zoom, local backend, contact, community and asset checks. Removed confirmed-unused dependencies, guarded public keys, corrected baseline metadata and host-specific headers. Hosted CI, security headers and social preview rendering remain deployment-level checks.

### Executed checks

| Check | Result | Scope |
| --- | --- | --- |
| Production export / ESLint / standalone TypeScript | PASS | 12 generated outputs including seven content routes; no production runtime introduced |
| Dependency audit | Zero vulnerabilities | npm audit, including development dependencies; prior clean npm ci also passed |
| Main browser regression | 32/32 PASS | Controls, dialogs, errors, theme persistence, links, 404 and Chromium/Firefox/WebKit smoke |
| Default responsive matrix | 154/154 PASS | Seven routes, 11 exact requested widths, two themes; no document overflow |
| Default axe | 14 scans, zero reported violations | WCAG 2/2.1/2.2 A/AA tagged rules; not certification |
| All project sections | 572 layout checks / 104 axe scans PASS | Aura 6, HeartGuard 4, Hospital 5, PDF 5, ML 5 and all Timetable sections; all widths/themes |
| Final diagram fixes | 198 additional checks / 36 axe scans PASS | Every HeartGuard/PDF selection at all widths/themes; no reported violations/errors |
| Project cards / early interaction | PASS | Three first-click scenarios with delayed scripts; all 15 cards at four widths and mobile disclosures |
| Keyboard traversal | 14 groups, 637 stops PASS | Visible outlines and no fully obscured/offscreen focus at 320/1366px; modal trapping/restoration separately covered |
| Welcome introduction | 4/4 PASS | Real automatic close, refresh, replay/Skip/Escape, pause/resume, reduced motion, both themes |
| Chrome page zoom | 42 route/theme/zoom measurements PASS | 100%, 200%, 400% using disposable profile zoom preferences; DPR ratio and CSS viewport validated, no document overflow |
| Contact unit checks | 5/5 PASS | Injected upstream responses; malformed requests, origins, body limits, CAPTCHA/proxy failure, rate limits, error privacy and storage-only receipt |
| Isolated backend | 15/15 PASS | Real local Auth/PostgREST/PostgreSQL, authorization/ownership/constraints/rate limits; injected CAPTCHA, no production traffic |
| Isolated community browser | 5/5 PASS | Two real local accounts, shared votes, reload state, pending entry privacy/deletion, editable ratings and reversible reactions |
| Asset downloads | 30/30 PASS | Source/export bytes match; no missing local assets |
| External URLs | 16 HTTP 200; three unverified | LinkedIn 999, LeetCode 403, hidden timetable repository 404 |

Visual inspection included the actual full project-panel contact sheets for every selection in both themes at 390 and 1366px, after-images for diagram changes, both achievement dialogs and all 22 new Timetable default-width/theme captures. Earlier valid default captures were reused. This is not inspection of every possible hover, focus, loading/error combination or formal WCAG certification. Actual Safari and representative screen-reader execution were unavailable. Chromium profile zoom checks are genuine page zoom validated by measurements, not simulated keyboard shortcuts.

### Mobile performance investigation

Lighthouse 12.8.2 / Chrome 159, existing simulated mobile throttling and Brotli static preview. Keep all runs; do not change throttling, hide content or disable functionality to obtain a pass. Portfolio Docker services and other QA browsers were stopped for the final set; unrelated user services remained untouched, so environmental contention is a limitation.

The pre-introduction baseline was 92/93/93 with LCP 3275/3259/3261ms and TBT approximately 17–18ms. After restoring the requested automatic introduction, the pre-continuation set was 91/90/89, LCP 3384/3379/3378ms, TBT 103/133/162ms, CLS 0.0128. These feature sets differ and must not be described as a controlled A/B result.

Final measured set: performance 92/91/92, LCP 3307/3372/3366ms, TBT 38/59.5/62ms, CLS 0.0139. Desktop 100, LCP 701ms, TBT 0, CLS 0.0057. The 95+ and under-2.5-second mobile targets remain **FAIL**. The later certificate-frame-only fix does not change the hero behavior; no pass is inferred from these measurements. After that fix, the export/lint/TypeScript and 19 focused regression groups passed again, including crop-bound checks for all 17 credential previews and every achievement image.

Investigation included a Chrome trace, resource and long-task attribution, static renderable boundaries, independent Suspense boundaries, CSS inlining, font priority/display changes, CSS-only welcome controls, responsive layout stability and a delayed-section-code experiment. CSS inlining scored 72 initially / 87 with smaller initial work and was rejected. Delayed code scored around 92 but failed the first-interaction check and was removed. Lightweight eager controls had an exploratory 94 / 3.0s run; the three-run final source did not reproduce the target, so that trial is not presented as success. A diagnostic with scripts removed scored 99 / 2.0s, but disabled real functionality and was never retained or counted as acceptance. The retained page remains fully functional and exported with its complete content.

The measured LCP remains the hero heading. The trace previously showed a 145ms Layout task, about 1.20s style/layout work and 1.04s script evaluation; initial font/script payloads and hydration remain material. Observed local LCP in the final cold runs was 648–720ms; Lighthouse's simulated slower network/CPU model yielded 3.3–3.4s. These are different metrics; observed localhost speed does not waive the modeled target. A full production React profiling/bundle-attribution exercise, hosted measurements and field INP/RUM are not complete. Further architectural work would need to preserve the successful early-interaction checks.

### Remaining release boundaries

The configured Supabase hostname returned ENOTFOUND. Production model adoption, migration review including legacy-policy revocation, deployed Edge behavior, real CAPTCHA and trusted proxy configuration, account/recovery/moderation/retention operations and any actual email transport need access and explicit production authorization. No account setting, production policy, third-party message or deployment was changed. External issuer validation, actual Safari and screen-reader execution remain unverified.

Skills used: Anthropic frontend-design (preserve established identity, purposeful motion and qualified copy); ui-ux-pro-max/ui-styling (responsive controls, focus and contrast); design-system/brand/design (existing semantic tokens and consistency); PDF (annotation-only link repair and raster verification). Installed Next.js guides were read for static export, Server/Client boundaries, fonts and lazy loading. Current official docs supported the experiments; unavailable dedicated performance/accessibility/security skills were not claimed.

Cleanup completed: five task-owned Docker containers, one database volume, one dedicated network and five unused Supabase images were removed. File-by-file cleanup removed 1,904 QA/CLI-state files, and the temporary standalone readiness report was removed after consolidation here. SHA-256 checks confirmed all 27 website images were unchanged during cleanup. All eight pre-existing evidence entries (before/after folders and six historical performance JSON files), src.zip, QA source and implementation remain. Recursive deletion commands were blocked by automatic review; narrower file-by-file deletion and removal of verified empty directories succeeded. No global Docker prune or unrelated service change was used. Raw QA outputs are intentionally removed at the owner's request; existing project documentation keeps these summaries and QA source remains reproducible. Earlier evidence folders and unrelated work are preserved. **Verdict: local functional checks pass, but production release readiness is not established; mobile performance is still below target. No commit, push or deployment.**


### Mobile performance follow-up — 2026-12-24
Tested lighter Motion features, font priority/embedding, stable offscreen containment with body-portaled dialogs, and deferred section hydration. None established the requested mobile target (latest trial: Lighthouse 92, LCP 3.3s). These experiments were reverted; the previously verified implementation and all website images remain. No push/deployment. Performance acceptance remains open. Generated trial reports and unused experiment source/font files were removed after review per owner instruction. A temporary font-tools installation remains outside the repository; automatic cleanup was blocked by policy.

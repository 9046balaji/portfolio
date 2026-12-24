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

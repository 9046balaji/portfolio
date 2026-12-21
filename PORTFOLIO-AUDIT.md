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

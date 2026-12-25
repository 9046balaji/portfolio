# Konda Balaji Rao — portfolio

Personal portfolio covering cloud and DevOps work, projects, education and credentials. The site includes six project case studies, a searchable project collection, credential previews, light and dark themes, and a visitor community section. Smart Timetable appears first and Aura Bank second. The December 2026 HackerRank Orchestrate achievement includes the supplied rank certificate and four platform recap images in one evidence gallery; the May records remain.

## Development

Requires Node.js 22 and npm. Install dependencies with `npm ci`, then run `npm run dev`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` to check the project. The build uses Next.js static export and writes the site to `out/`; serve that directory with a static web server for a production preview.

The stack is Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion and Supabase. Images are unoptimized in the static export. See `next.config.ts` for the current configuration and `package.json` for exact dependency ranges. Unused Three.js, its type package, clsx and tailwind-merge were removed after checking source imports. Playwright Core and axe-core are development dependencies for reproducible browser checks.

## Visitor features and configuration

The browser uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` when configured. These values are public client configuration, not secrets; database permissions must be enforced by Supabase policies. Do not put a service-role key in the client. The repository's `supabase-schema.sql` describes intended policies, but does not prove the live database uses them. Contact delivery, deployed permissions and anti-spam controls require separate verification. Local interface state does not guarantee that a submission reached the database.

The welcome introduction starts automatically on a fresh homepage load or refresh and closes after its roughly 3.2-second sequence plus a short completion pause. Skip or Escape closes it immediately; the replay button remains available. Reduced motion skips automatic playback. This is a labeled visual simulation and performs no deployment. Credentials and academic result images in `public/` are publicly accessible assets. Review their contents before distributing or deploying the site.

The owner explicitly permits the existing images, including academic originals, to remain on the website. They have not been deleted, replaced or redacted. Local audit output is ignored by Git.

## Community implementation and verification

The default build preserves the existing integration. Poll and skill selections are explicitly device preferences and do not silently write shared votes. The configured hosted Supabase hostname currently fails DNS resolution; this is still a release blocker for the existing remote integration.

An isolated authenticated replacement is implemented behind `NEXT_PUBLIC_COMMUNITY_V2=true`. It includes shared aggregate counts, account-owned ratings/reactions/votes/endorsements, pending guestbook moderation, viewing/removing your own guestbook entries, and a protected contact storage endpoint. Read [local setup and production boundaries](supabase/LOCAL-DEVELOPMENT.md). The new model is a proposal; no production SQL or auth setting has been changed. Contact success confirms storage and explicitly does not claim email delivery.

Copy only the public configuration names from [.env.example](.env.example); never put server keys in public variables. The build rejects privileged Supabase keys in public configuration. See [completion checklist](PORTFOLIO-COMPLETION-CHECKLIST.md) and [audit](PORTFOLIO-AUDIT.md#final-local-review--24-december-2026) for exact test scope and remaining production boundaries.

## Reproducible local checks

`npm run qa:contact` runs five isolated handler test groups without Docker or external services. `npm run qa:backend` needs the isolated local Supabase stack and an ignored local configuration file. `npm run qa:browser` checks the static export in Chromium, Firefox and WebKit, including 154 route/theme/width combinations and 14 default-state axe scans, plus the new achievement gallery. Install Firefox and WebKit with `npx playwright-core install firefox webkit`; local Chromium uses installed Chrome by default. Set `QA_BROWSER_CHANNEL=chromium` to use a Playwright Chromium install instead. The CI workflow installs its browsers. WebKit smoke checks are not Safari certification.

`npm run qa:preview` serves the static export at loopback port 4173; `npm run qa:assets` checks exported public bytes, downloads and selected external links. `qa/performance.mjs` retains the Lighthouse 12.8.2 comparison methodology: set `LIGHTHOUSE_CLI` to an isolated installation of that version, `ENCODING=br`, then pass three mobile report names and a desktop name. Lighthouse is kept outside project dependencies because the old benchmark version introduces development dependency advisories. Evidence is written beneath ignored `evidence/`; do not upload it publicly. Passing isolated or synthetic checks does not establish deployed behavior.

## Project structure

- `src/app/` — homepage, metadata and project case studies.
- `src/components/` — portfolio sections and interactive controls.
- `public/` — static images, documents and other assets.
- `supabase-schema.sql` — proposed database schema and policies.
- `PORTFOLIO-AUDIT.md` — prior evidence, limitations and outstanding checks.
- `qa/performance.mjs` — local static-preview performance helper.

The audit records previous local checks; rerun them after changes and verify deployed behavior separately. Do not apply database changes or deploy without authorization.

## Final local verification — 24 December 2026

The case-study audit covers every selection: Aura Bank (6), HeartGuard (4), Hospital Management (5), PDF Tools (5), ML Showcase (5), plus the complete Timetable study. `npm run qa:projects` checks all 26 states at 11 widths in both themes (572 checks) and runs 104 section accessibility scans. `npm run qa:early` checks first interactions with delayed script delivery and all 15 project cards. `npm run qa:keyboard` checks keyboard traversal, outlines and unobscured focus. `npm run qa:zoom` verifies real Chrome page zoom through disposable profile settings, DPR and viewport ratios; it does not infer zoom from keyboard shortcuts.

The home page retains complete static content. Responsive project previews now use CSS to avoid hydration-time layout shifts. The welcome introduction, theme toggle and mobile menu use ordinary React and CSS instead of loading Motion for those controls. The introduction still starts on full refresh, auto-dismisses, and supports pause/resume, replay, Skip and Escape. Optional heading-font display allows a browser to retain a fallback on a slow first visit; the configured typefaces remain Inter and JetBrains Mono. Full-page CSS inlining and delayed section code were tested and rejected after performance or first-interaction failures.

The résumé's malformed HeartGuard repository URI was corrected. Its page stream, extracted text, metadata and rendered PNG hash remained unchanged. All website images, including academic originals and the five supplied HackerRank images, are retained. Generated QA output and only this task's Docker resources are removed after testing; reproducible QA scripts and implementation remain. See the master checklist for the measured performance result and release blockers. No push or deployment is authorized or performed.

# Konda Balaji Rao — portfolio

Personal portfolio covering cloud and DevOps work, projects, education and credentials. The site includes five project case studies, a searchable project collection, credential previews, light and dark themes, and a visitor community section.

## Development

Requires Node.js 22 and npm. Install dependencies with `npm ci`, then run `npm run dev`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` to check the project. The build uses Next.js static export and writes the site to `out/`; serve that directory with a static web server for a production preview.

The stack is Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion and Supabase. Images are unoptimized in the static export. See `next.config.ts` for the current configuration and `package.json` for exact dependency ranges.

## Visitor features and configuration

The browser uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` when configured. These values are public client configuration, not secrets; database permissions must be enforced by Supabase policies. Do not put a service-role key in the client. The repository's `supabase-schema.sql` describes intended policies, but does not prove the live database uses them. Contact delivery, deployed permissions and anti-spam controls require separate verification. Local interface state does not guarantee that a submission reached the database.

The deployment simulation is optional. Credentials and academic result images in `public/` are publicly accessible assets. Review their contents before distributing or deploying the site.

## Project structure

- `src/app/` — homepage, metadata and project case studies.
- `src/components/` — portfolio sections and interactive controls.
- `public/` — static images, documents and other assets.
- `supabase-schema.sql` — proposed database schema and policies.
- `PORTFOLIO-AUDIT.md` — prior evidence, limitations and outstanding checks.
- `qa/performance.mjs` — local static-preview performance helper.

The audit records previous local checks; rerun them after changes and verify deployed behavior separately. Do not apply database changes or deploy without authorization.

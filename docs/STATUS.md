# Status

Updated 2026-12-25, after Phase 3 cleanup (Batches 1–5).

## Built

- Next.js 16.4.6 App Router + TypeScript; Tailwind CSS + shadcn/ui (Radix, Nova); next-themes;
  Motion; Three.js lanyard; Lenis.
- Public pages: `/`, `/about`, `/projects`, `/projects/[slug]` (FileFlow and n8n case studies as
  TSX), `/blog`, `/blog/[slug]` (MDX via `@mdx-js/mdx` + `remark-gfm`), `/experience`, `/contact`,
  `/testimonials` (present at its URL but unlinked and `noindex` until a published+consented quote
  exists), custom 404.
- Data: PostgreSQL (Neon) via Prisma 7.10.1 (exact pin) and `@prisma/adapter-neon`; models Message,
  Project, Post, PostView, Testimonial, SiteStatus; `prisma.config.ts` uses
  `DATABASE_URL_UNPOOLED` for CLI and pooled `DATABASE_URL` in the app.
- Auth/admin: Auth.js v5 GitHub OAuth; `/admin` workspaces for projects, posts/editor/analytics,
  messages, testimonials and site status.
- Contact: Zod + React Hook Form, Server Action, Resend, Upstash Ratelimit.
- SEO: metadata helper, canonicals, descriptions capped at 160 characters, OG/Twitter image
  routes, Person JSON-LD, `sitemap.ts`, `robots.ts`, `icon.svg`, theme-color sync, public-only
  Vercel Analytics.
- Phase 3 cleanup: removed unused CSS tokens (`--heat-3`, `--surface-sheen-a/b`); uninstalled
  `gsap`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `prettier` and the redundant direct
  `eslint-plugin-jsx-a11y` declaration; moved QA scripts to `scripts/qa/` with temp/`QA_OUT_DIR`
  output and local DB guards; deferred TODO 10.14 (below).

## Deferred / blocked

- Batch 6 skill deduplication is **blocked** pending explicit owner confirmation that Cursor and
  Devin are unused. All eight Prisma skill files (4 directories × 2 skills) are preserved.
- TODO 10.14 (`src/lib/projects.ts` removal) is deferred: live consumers are `prisma/seed.ts`
  (`projects`, `featuredProjects`), `src/components/home/selected-work.tsx` (`projectsIntro`)
  and `src/components/projects/projects-showcase.tsx` (`projectsIntro`).

## Verification (local, 2026-12-25)

- `npx tsc --noEmit`, `npm run lint`, `npm test` (23 files / 204 tests) and `npm run build`
  (26 static pages; 32 app-path route entries): pass.
- Browser regression against a local production build: 23/23 checks pass; public QA scripts pass.
  Admin QA was validated only against an isolated loopback test DB (status default read-only plus
  opt-in mutation, testimonials zero-row guard, populated-DB refusal).
- `docs/stitch-review/` remains absent; screenshots live only in OS temp outside the repo. Active
  lanyard asset hashes are unchanged.
- Not verified: production/live database contents, Vercel deployment, live Resend delivery,
  Lighthouse and the manual deployed accessibility audit. Lighthouse has not been run.

## Launch blockers

- No blog posts or testimonials are seeded locally; `prisma/seed.ts` seeds projects and site
  status only and creates no Post rows. `/testimonials` stays unlinked and `noindex` until a
  published+consented quote exists. Live database contents are unverified.
- No resume PDF is tracked (`public/Koushik_C_Resume.pdf` is gitignored); host a current copy and
  set `RESUME_URL` to enable the resume CTAs.
- `CONTACT_FROM` domain verification and production env values are not verified from this repo.
- Not built: security headers/CSP, PWA manifest, Speed Insights.

## Rule

- Do not deploy publicly until every navigation target exists and the launch checklist passes.

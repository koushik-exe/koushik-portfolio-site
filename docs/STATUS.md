# Status

Updated 2026-12-26, after production-readiness Phases 4–8.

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
- Production-readiness Phases 4–8: contact form fails closed on missing production config, rate
  limits before persistence and logs only safe error names; static-compatible CSP and security
  headers (`poweredByHeader` off); hardened view API with per-client throttling and generic JSON
  errors; server-side MDX guard rejects executable expressions, spreads and unknown props; tracked
  personal email removed from docs; accessibility contrast, target-size, no-JS navigation and 404
  theme fixes; performance work optimizes the lanyard badge with `next/image`, pauses the lanyard
  animation when hidden/offscreen, defers Lenis and the mobile navigation sheet, and excludes
  `docs/` from Tailwind scanning; public, admin and global error boundaries plus safe server-data
  error wrapping and logging.

## Deferred / blocked

- Batch 6 skill deduplication is **blocked** pending explicit owner confirmation that Cursor and
  Devin are unused. All eight Prisma skill files (4 directories × 2 skills) are preserved.
- TODO 10.14 (`src/lib/projects.ts` removal) is deferred: live consumers are `prisma/seed.ts`
  (`projects`, `featuredProjects`), `src/components/home/selected-work.tsx` (`projectsIntro`)
  and `src/components/projects/projects-showcase.tsx` (`projectsIntro`).
- Performance follow-ups left as recommendations: route-specific font preload reduction (all four
  faces are used above the fold) and Motion code-splitting (shared hooks across four components).

## Verification (local, 2026-12-26)

- `npx tsc --noEmit`, `npm run lint`, `npm test` (29 files / 251 tests) and `npm run build`
  (26 static pages; 32 app-path route entries): pass.
- Browser regression against a local production build: 23/23 checks pass; accessibility checks
  9/9 pass; contact and experience QA scripts pass; mobile sheet lazy-load, focus trap/return,
  Escape close, no-JS badge, reduced-motion Lenis skip and desktop trigger visibility pass.
- Admin auth matrix against an isolated loopback test DB: signed-out and non-admin requests
  redirect to `/admin/signin`; the admin session reaches all eight admin workspace pages with
  200 responses and no error UI. No admin mutations were performed in Phase 9.
- SEO checks pass: titles, descriptions ≤160 characters, canonicals, Open Graph/Twitter tags,
  `robots.txt`, 8-URL sitemap, 1200×630 PNG social cards, and `noindex` on `/testimonials` and
  `/admin/signin`. Security headers are present; CSP smoke check with the local analytics stub
  reports no violations and theme switching plus OAuth form action still work.
- Lanyard WebGL drag and click change the canvas; the no-WebGL fallback image loads; active
  lanyard asset hashes are unchanged.
- Database-outage simulation: public and blog error boundaries show generic error UI (500) with
  no server details, the views API returns a generic 503 JSON response, cached static pages,
  social cards and sitemap still return 200, and `/admin/*` still redirects to sign-in.
- `docs/stitch-review/` remains absent; screenshots live only in OS temp outside the repo.
- Not verified: production/live database contents, Vercel deployment and edge headers/HSTS,
  end-to-end GitHub OAuth callback, live Resend/Upstash delivery, hosted `RESUME_URL`, Lighthouse
  and the manual deployed accessibility audit. Lighthouse has not been run.

## Launch blockers

- No blog posts or testimonials are seeded locally; `prisma/seed.ts` seeds projects and site
  status only and creates no Post rows. `/testimonials` stays unlinked and `noindex` until a
  published+consented quote exists. Live database contents are unverified.
- No resume PDF is tracked (`public/Koushik_C_Resume.pdf` is gitignored); host a current copy and
  set `RESUME_URL` to enable the resume CTAs.
- `CONTACT_FROM` domain verification and production env values are not verified from this repo.
- Not built: PWA manifest, Speed Insights, and an app-level HSTS header (verify edge behavior on
  Vercel before launch).

## Rule

- Do not deploy publicly until every navigation target exists and the launch checklist passes.

# Status

Updated 2026-12-29, after the AgentRelay home Toolkit workflow card (with auto-play), its follow-up and the AgentGate concept-prompt integration on both project case studies.

## Built

- Stack: Next.js 16.4.6 App Router + TypeScript, Tailwind + shadcn/ui (Radix, Nova), next-themes, Motion,
  Three.js lanyard, Lenis.
- Public pages: `/`, `/about`, `/projects`, `/projects/[slug]` (FileFlow and n8n TSX case studies),
  `/blog`, `/blog/[slug]` (MDX via `@mdx-js/mdx` + `remark-gfm`), `/experience`, `/contact`,
  `/testimonials` (unlinked, `noindex`; no published+consented quote) and a custom 404.
- Data: PostgreSQL (Neon), Prisma 7.10.1 (exact pin) + `@prisma/adapter-neon`; models Message, Project,
  Post, PostView, Testimonial, SiteStatus. `prisma.config.ts` uses `DATABASE_URL_UNPOOLED` (CLI) and pooled
  `DATABASE_URL` (app).
- Auth/admin: Auth.js v5 GitHub OAuth; `/admin` workspaces for projects, posts/editor/analytics, messages,
  testimonials and site status.
- Contact: Zod + React Hook Form, Server Action, Resend, Upstash Ratelimit.
- SEO: metadata helper, canonicals, ≤160-character descriptions, OG/Twitter image routes, Person JSON-LD,
  `sitemap.ts`, `robots.ts`, `icon.svg`, theme-color sync, public-only Vercel Analytics.
- Cleanup: removed unused CSS tokens (`--heat-3`, `--surface-sheen-a/b`); uninstalled `gsap`,
  `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `prettier`, redundant `eslint-plugin-jsx-a11y`; QA
  scripts in `scripts/qa/` (temp/`QA_OUT_DIR` output, local DB guards); `src/lib/projects.ts` removal refactor deferred (below).
- Hardening (Phases 4–8): contact form fails closed without production config, rate-limits before
  persistence, logs only safe error names; static-compatible CSP and security headers (`poweredByHeader`
  off); view API per-client throttling with generic JSON errors; MDX guard rejects executable expressions,
  spreads and unknown props; tracked personal email removed from docs; contrast, target-size, no-JS
  navigation and 404 theme fixes; public/admin/global error boundaries with safe server-data wrapping/logging.
- Performance: lanyard badge uses `next/image` and pauses when hidden/offscreen; Lenis and mobile nav
  sheet deferred; `docs/` excluded from Tailwind scanning.
- Concept prompts (2026-12-29): React Bits AgentGate (JS + CSS variant, typed) in
  `src/components/motion/agent-gate/`, with optional wording overrides, a stable undo focus target, ring focus
  styles and a reserved display slot. A shared `ConceptGate` band renders on `/projects/n8n-ai-career-platform`
  (`Let Ollama read the resume?`) and `/projects/fileflow` (`Organize this folder?`); both are labelled
  illustrations, not shipped product screens. Checked by `scripts/qa/check-agent-gate.mjs`.
- Home workflow relay (2026-12-29): React Bits AgentRelay (JS + CSS variant, typed) in
  `src/components/motion/agent-relay/`, replacing the static Workflow rail in the home Toolkit card
  (`workflow-panel.tsx`, now a Server Component). PROFILE-backed stages Query, Clean, Automate, Explain
  under a `Raw data` hub; caption labels the signal as an illustration (it cycles on its own or follows a
  picked stage); stacked under a 380px container with wrapped tool lines; bridged theme tokens, 2px ring
  focus, roving-tabindex radio group and a permanent polite status region. Auto-play cycles the four
  stages while visible with a Play/Pause control; it pauses on hover, keyboard focus in the radio group,
  offscreen, hidden tab and reduced motion, and any stage pick pauses it until Play. Pulse runs on user
  picks and auto-play steps, cancels offscreen, on hidden tabs and live reduced-motion changes; reduced
  motion keeps the final state static with no auto-play. Checked by `scripts/qa/check-agent-relay.mjs`.

## Deferred / blocked

- Skill dedup **blocked** pending explicit owner confirmation that Cursor and Devin are unused;
  all eight Prisma skill files (4 directories × 2 skills) preserved.
- `src/lib/projects.ts` removal refactor deferred; live consumers: `prisma/seed.ts` (`projects`,
  `featuredProjects`), `src/components/home/selected-work.tsx` and
  `src/components/projects/projects-showcase.tsx` (`projectsIntro`).
- Performance follow-ups (recommendations only): route-specific font preload reduction (all four faces used
  above the fold) and Motion code-splitting (shared hooks across four components).

## Verification (local, 2026-12-26)

- `npx tsc --noEmit`, `npm run lint`, `npm test` (29 files / 251 tests), `npm run build` (26 static pages;
  32 app-path route entries): pass.
- Browser regression on a local production build: 23/23 checks and 9/9 accessibility checks pass; contact
  and experience QA scripts pass; mobile sheet lazy-load, focus trap/return, Escape close, no-JS badge,
  reduced-motion Lenis skip and desktop trigger visibility pass.
- Admin auth matrix on an isolated loopback test DB: signed-out/non-admin requests redirect to
  `/admin/signin`; admin session loads all eight admin workspace pages (200, no error UI). No admin
  mutations in Phase 9.
- SEO: titles, ≤160-char descriptions, canonicals, OG/Twitter tags, `robots.txt`, 8-URL sitemap, 1200×630
  PNG social cards, `noindex` on `/testimonials` and `/admin/signin` pass. Security headers present; CSP
  smoke check with local analytics stub shows no violations; theme switching and OAuth form action work.
- Lanyard: WebGL drag/click change the canvas; no-WebGL fallback image loads; active asset hashes unchanged.
- AgentRelay workflow card (2026-12-29): `npx tsc --noEmit`, `npm run lint`, `npm test` (30 files / 259
  tests), `npm run build` (26 static pages) and browser QA against the local production build pass:
  `check-agent-relay.mjs` 328/328 checks (both themes × 320/375/768/1024/1280, layout, keyboard, motion,
  auto-play cycle and Play/Pause control, hover/keyboard-focus pause, reduced motion, no-JS, contrast) and
  `check-toolkit.mjs` 90/90 regression checks.
- Lanyard ribbon clamp (2026-12-28): `npx tsc --noEmit`, `npm run lint`, `npm test` (30 files / 259 tests),
  `npm run build` and `node scripts/qa/shots-lanyard.mjs` (31 PNGs; all assertions pass) pass against a
  local production build at 375/768/1280 in both themes, reduced motion and forced no-WebGL fallback.
- Database-outage simulation: public and blog error boundaries show generic error UI (500) with no server
  details; views API returns generic 503 JSON; cached static pages, social cards and sitemap still return
  200; `/admin/*` still redirects to sign-in.
- `docs/stitch-review/` remains absent; screenshots live only in OS temp outside the repo.
- Not verified: live database contents, Vercel deployment/edge headers/HSTS, end-to-end GitHub OAuth
  callback, live Resend/Upstash delivery, hosted `RESUME_URL`, Lighthouse (not yet run) and manual deployed
  accessibility audit.

## Launch blockers

- No blog posts or testimonials seeded locally (`prisma/seed.ts` seeds projects and site status only, no
  Post rows); live database contents unverified. `/testimonials` stays unlinked and `noindex` until a
  published+consented quote exists.
- No resume PDF tracked (`public/Koushik_C_Resume.pdf` is gitignored); host a current copy and set
  `RESUME_URL` to enable resume CTAs.
- `CONTACT_FROM` domain verification and production env values unverified from this repo.
- Not built: PWA manifest, Speed Insights, app-level HSTS header (verify Vercel edge behavior before launch).

## Rule

- Do not deploy publicly until every navigation target exists and the launch checklist passes.

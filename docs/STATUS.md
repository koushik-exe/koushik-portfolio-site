# Status

Updated 2027-01-02, after the all-pages scroll-performance pass (pause decorative WebGL during scroll, remove blur over the canvas, fix Lenis lifecycle/route sync, reveal and MagicBento scroll costs).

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
- Performance: lanyard badge uses `next/image` and pauses when hidden/offscreen; mobile nav sheet
  deferred; `docs/` excluded from Tailwind scanning. Scroll-performance pass (2027-01-02): shared
  `src/lib/scroll-activity.ts` signal pauses Grainient and the home lanyard ~140ms after the last scroll
  event (they resume after motion settles); Grainient renders at DPR 1 and caches pointer bounds on
  resize; public header is solid (no backdrop blur over the animated canvas) and experience cards are
  translucent without blur; body gradient wash moved to a fixed `body::before` layer (no
  `background-attachment: fixed`); on software WebGL rasterizers (SwiftShader/llvmpipe) Grainient
  draws one static frame and the lanyard uses the single still-frame path (no loop, no drag/flip),
  detected via `src/lib/webgl-capability.ts`; Lenis loads on mount for fine
  pointers (never under reduced motion),
  resets to top on push navigation, resizes on route change and stops inertia on navigate;
  AnimatedContent `blur={6}` reveals removed; MagicBento no longer measures on scroll events.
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
- Scroll reveals (2026-12-30): React Bits AnimatedContent adapted on Motion in
  `src/components/motion/animated-content.tsx` (safe subset: rise, scale, blur, rotate, tilt, wipe and
  stagger; optional `as` for `ul`/`ol`/`dl`/`li` and `hidden` for filterable bands; no
  `trigger="mount"` or lifecycle callbacks; shared scheduler in
  `src/components/motion/reveal-budget.ts` reserves each animation's actual start/end including duration
  and stagger and caps concurrent reveal animations at six; `Reveal`/`RevealGroup` use the same
  scheduler). Content-first below-fold arming; a revealed block re-arms after fully leaving the viewport and replays on its
  next entry from either direction, without reverse scrub; focus inside prevents arming/re-arming and focusin
  reveals immediately with no delay/animation; reduced motion (initial and live) renders the final state
  immediately; full cleanup; inline styles cleared
  on the frame after Motion's final write with CSS transitions briefly disabled; no GSAP.
  Whole-portfolio rollout: home Selected work, Toolkit section opener and ClosingCta (`wipe="up"`);
  Record and the Toolkit grid/relay keep their own motion as sole owner; About sections and project cards
  (`as="ul"`, `stagger={0.06}`); Projects archive per card; FileFlow/n8n case-study bands; Blog index
  topics/close plus post rows (`as="li"`); Experience per role (`hidden` when filtered). Blog article
  body, contact, testimonials, admin and error pages unchanged. Attribution in `THIRD-PARTY-NOTICES.md`
  and `DESIGN.md` 6.5. Checked by `scripts/qa/check-animated-content.mjs` (plus
  `src/components/motion/reveal-budget.test.ts`).
- Keyword review band (2026-12-29): React Bits RewriteDiff (JS + CSS variant, typed) adapted at
  `src/components/motion/rewrite-diff/` (`rewrite-diff.tsx`/`.css`, `compare.ts` + `compare.test.ts` with
  9 tests) and mounted on `/projects/n8n-ai-career-platform` as the `KeywordReview` band
  (`src/components/projects/n8n/keyword-review.tsx`, copy `n8nKeywordReview` in
  `src/lib/n8n-platform.ts`), rendered between `StageWorkspace` and the scoring/Sheets grid. Eyebrow
  "Illustration · concept keyword review", heading "Reviewing extracted keywords"; body restates the
  PROFILE.md prompt-engineering and code-level filtering fact; synthetic keyword line "ms excel /
  advanced excel, sql" → "Microsoft Excel, SQL"; visible caption "Synthetic keyword line, not resume data
  or captured model output. Illustration only." Theme tokens (`--muted` outer, `--card` panel, `--success`
  added, `--destructive` removed, `--ring` focus); roving tabindex plus ArrowLeft/Right move the active
  edit and focus; focus hands off to the header Undo on complete or Accept otherwise; 44px controls;
  reserved `.rewrite-diff-slot`; reduced motion instant; SSR text and no-JS readable; hydration mismatch
  fixed by keeping word-span markup stable under reduced motion. Attribution in a header comment and
  `THIRD-PARTY-NOTICES.md` (MIT + Commons Clause, Copyright (c) 2026 David Haz; also covers AgentGate and
  AgentRelay). `DESIGN.md` §15.7 records the band. Checked by `scripts/qa/check-rewrite-diff.mjs`.
- Context budget band (2026-12-30): React Bits ContextMeter (JS + CSS variant, typed) adapted at
  `src/components/motion/context-meter/` (`context-meter.tsx`/`.css`) and mounted on
  `/projects/n8n-ai-career-platform` as the `ContextBudget` band
  (`src/components/projects/n8n/context-budget.tsx`, copy `n8nContextBudget` in
  `src/lib/n8n-platform.ts`), rendered between `EngineeringNotes` and `ConceptGate` in
  `n8n-case-study.tsx`. Eyebrow "Illustration · concept context budget", heading "How a resume and
  listing could share a context window", body restating the PROFILE.md local fit-scoring fact and
  saying the counts are synthetic and not a workflow screen. Shown open by default: title/aria-label
  "Illustration context window", 10,000-token limit, 48 segments, radius 22, width 320, duration 360,
  showRemaining; items Prompt rules 1,200 / Resume extract 2,400 / Job listing 3,100 / Scoring
  instructions 1,100 (7,800 total, 78% used, Available 2,200 tokens); note "Synthetic token counts for a
  10,000-token illustration budget. Not the model's limit or captured usage." Theme tokens from
  `globals.css` (`--record-1..4`, `--muted`, `--foreground`, `--destructive`, `--card`, `--border`,
  `--ring`); 44px rows, 2px `--ring` focus rings, Escape closes/unpins and returns focus to the toggle,
  role=group + token-unit aria-labels, `aria-describedby` on toggle and group links to the visible note,
  inert + `aria-hidden` collapsed clip, `onSelect` normalized item, and reduced motion uses duration 0
  with Motion. The ContextMeter root renders at its natural height (no 22.5rem stage/min-height and
  no external slot wrapper); the right column wrapper in `context-budget.tsx` reserves the expanded
  height (`min-h-[27.5rem] min-[360px]:min-h-[25rem] min-[390px]:min-h-[26rem]`, `gap-3`, `lg:col-span-5`),
  keeping the caption 12px under the card in both states with slack below so content below the
  section never shifts on toggle; row bars hide at <=300px container width, and at <=310px the open
  heading/caption wrap with `text-wrap: balance` (at 320px viewport "7,800 / 10,000 tokens" balances
  onto two lines). Attribution in `THIRD-PARTY-NOTICES.md`; `DESIGN.md` §15.7 records the band.
  Checked by `scripts/qa/check-context-meter.mjs`.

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
- RewriteDiff keyword review (2026-12-29): `npx tsc --noEmit`, `npm run lint`, `npm test` (31 files / 268
  tests) and `npm run build` (26 static pages) pass; browser QA on a local production build passes
  `check-rewrite-diff.mjs` 335/335 checks (both themes × 320/375/768/1024/1280, SSR/no-JS, copy,
  keyboard/roving tabindex, focus handoff, Accept/Reject/Undo, reduced motion including live change,
  target sizes, contrast, caption stability, console/hydration errors) and regressions
  `check-agent-gate.mjs` 200/200, `check-agent-relay.mjs` 328/328, `check-toolkit.mjs` 90/90. Screenshots
  live in OS temp only (`koushik-portfolio-qa/rewrite-diff`); QA server stopped.
- ContextMeter context budget (2026-12-30): `npx tsc --noEmit`, `npm run lint` (0 errors/warnings),
  `npm test` (31 files / 268 tests; run earlier in the session before the final layout polish, code
  paths unchanged) and `npm run build` (Next.js 16.4.6) pass; browser QA against the final rebuilt local
  production server on port 3123 passes `node scripts/qa/check-context-meter.mjs` 228/228 checks (both
  themes × 320/375/768/1024/1280, SSR/no-JS at 320/375/1280, raw HTML, default-open, collapse/reopen,
  column reservation, 12px caption-under-card gap and stable caption/column/below-content, hover/focus/pin,
  Escape focus return, focus rings, 44px targets, AA contrast, reduced motion including live preference
  change, console/hydration errors). Screenshots live in OS temp only (`koushik-portfolio-qa/context-meter`).
- AnimatedContent scroll reveals (2026-12-30): `npx tsc --noEmit`, `npm run lint`, `npm test`
  (32 files / 271 tests) and `npm run build` pass; browser QA against a freshly built local production
  server on port 3123 passes `node scripts/qa/check-animated-content.mjs` 256/256 checks (both themes ×
  320/375/768/1280 across `/`, `/about`, `/projects`, `/projects/fileflow`,
  `/projects/n8n-ai-career-platform`, `/blog` and `/experience`; raw HTML/no-JS, per-card/per-row
  below-fold arming only on load, re-arming and replay on re-entry from below and above, immediate
  focusin reveal with no delay/animation or scroll, sequential all-wrapper scroll with inline-style
  cleanup including staggered children and wipe masks, reduced motion on load and live preference
  change, CLS < 0.1, console/hydration errors), plus regressions
  `check-toolkit.mjs` 90/90, `check-agent-gate.mjs` 200/200, `check-agent-relay.mjs` 328/328,
  `check-rewrite-diff.mjs` 335/335, `check-context-meter.mjs` 228/228, `check-experience.mjs` and
  `check-contact.mjs` (pass). Screenshots live in OS temp only (`koushik-portfolio-qa/...`); QA server
  stopped.
- Scroll performance (2027-01-02): `npx tsc --noEmit`, `npm run lint`, `npm test` (33 files / 274 tests)
  and `npm run build` pass; browser QA against a rebuilt local production server on port 3123:
  `check-toolkit.mjs` 90/90, `check-animated-content.mjs` 256/256 (its live reduced-motion check now
  waits for cleared styles instead of racing a fixed 200ms delay). Playwright wheel-scroll probes
  (1440×900, 40×120px wheel steps) on `/`, `/about`, `/projects`, `/projects/fileflow`, `/experience`
  and `/blog`: p95 frame time 16.7–16.8ms everywhere, 0–5 frames over 33ms per route; on `/` baseline
  avg 20.5ms / p95 33.3ms / max 300ms improved to avg 17.3–17.6ms / p95 16.7ms / max 67–133ms, with
  zero WebGL draws during active scroll and animation resuming after settle; home p95 also matched `/`
  baseline without a background. Software WebGL rasterizers (SwiftShader) draw 0 WebGL calls/s at rest
  with Grainient and the lanyard on static frames. Route push navigations reset to top and history back
  restores scroll; reduced motion and touch skip Lenis; no-WebGL fallback gradients render. Screenshots
  in OS temp only; QA servers stopped.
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

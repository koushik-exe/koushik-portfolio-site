<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->



# PROJECT SPEC: Koushik C Portfolio

## Overview
Multi-page personal portfolio for Koushik C, a Data Analyst (SQL, Excel, Python) with an MBA in
Business Analytics, targeting entry-level Data Analyst, Business Analyst and MIS Analyst roles.
Audience: recruiters and hiring managers. The look should feel clean, credible and professional.
ALL content comes from PROFILE.md. Read it before writing any copy. Never invent facts.
UI/UX is unrestricted: any colour, font, layout, spacing, effect, animation or interaction is
allowed (DESIGN.md rank 4). The only fixed rules are ranked in DESIGN.md 1.3.1 — privacy rank 1,
honesty rank 2, accessibility and motion safety rank 3. Prefer theme tokens in
src/app/globals.css for anything reused.

Design system (tokens, type, spacing, radius, motion): see DESIGN.md. It describes the current
build and records decisions; it is not a style ban list.

## Rule priority (do not reorder)

Ranked in `DESIGN.md` 1.3.1. A lower rank always wins. There is no fifth rule.

1. **Privacy — rank 1, top priority.** No phone number, personal email, home address or private
   contact detail in the public repo; contact email comes only from `CONTACT_EMAIL`. No secrets:
   keys, tokens, passwords and credentials live in env vars and are never committed. No real
   private data in screenshots, dashboards, chat mockups, tables or sample rows — use synthetic or
   anonymised data and label it. Privacy outranks design, speed and convenience.
2. **Honesty — rank 2.** Facts come from `PROFILE.md`. Never invent metrics, employers, dates,
   testimonials, clients, credentials or results. A missing fact is a TODO, not a guess.
   Entry-level stays entry-level. Decorative charts are labelled as illustration.
3. **Accessibility and motion safety — rank 3, technical gates.** Visible focus, keyboard access,
   alt text, WCAG 2.2 AA contrast in both themes, `prefers-reduced-motion` final state, content in
   the HTML before scripts, no scroll-jacking, no custom cursor, no layout-shift animation, cleanup
   on unmount. These gates can veto an implementation, never a look.
4. **Everything else — rank 4, free.** Any visual or interaction idea is allowed. Reject nothing
   for being too decorative, off-brand, generic or "not the current build".

## Tech stack (do not add or swap libraries without asking)
- Next.js App Router + TypeScript (src/ directory, alias @/*)
- Tailwind CSS + shadcn/ui (Radix, Nova preset) + lucide-react + next-themes
- Motion (UI animation), GSAP + ScrollTrigger (scroll storytelling), Lenis (smooth scroll)
- PostgreSQL (Neon) + Prisma
- Auth.js (next-auth@beta), admin only
- Zod + React Hook Form
- MDX (@next/mdx) for blog and case studies
- Resend (email), Upstash Ratelimit (spam protection)
- ESLint (jsx-a11y), Prettier, Vitest (logic and Zod schemas), Playwright (browser, accessibility and visual checks)
- Deploy: GitHub + Vercel + Vercel Analytics

## Decisions already made (do not reverse)
- Cache Components is NOT enabled. Ignore the next-cache-components-* and next-partial-prefetching-* skills. Do not add cacheComponents to next.config.ts.
- Playwright is allowed for browser, accessibility and visual checks. Write Vitest tests for pure logic and Zod schemas.
- Ignore skills unrelated to a portfolio site: slides, banner-design, brand.
- No React Compiler.
- Prisma 7.10.1 is pinned (exact version, not ^); do not upgrade to the Prisma 8 RC. Read prisma.config.ts and the Prisma skills before writing any schema or client code. Do not guess the setup.
- Privacy is rank 1 (DESIGN.md 1.3.1). The public repo must never contain a phone number, personal email or home address. Contact email comes from env var CONTACT_EMAIL. No secrets in code; never commit .env.
- Web research is always allowed and never needs permission. Fetch official docs, reference sites, examples, changelogs and accessibility guidance proactively, and prefer live sources over memory. Research does not authorize installing a package, pasting third-party code unmodified, or committing secrets.

## Animation policy (changed 2026-12-03, DESIGN.md 3.2 and 3.3; ranked 3.4)

Animation is **allowed** site-wide. There are no motion bans left: text effects (typing, scramble,
split reveal, morph), count-ups, looping ambient motion, parallax, tilt, scroll-linked effects and
page fades are all permitted. Do not refuse an animation because it "moves on text" or "loops".

What still binds every animation (these are correctness rules, not taste):

- `prefers-reduced-motion: reduce` renders the final state immediately. No exceptions.
- Content is in the HTML and readable before any script runs. Never hide text until an animation fires.
- No scroll-jacking, no JavaScript scroll pinning, no page transition that blocks navigation.
- No animation of layout properties that causes layout shift (CLS stays under 0.1).
- No custom cursors. No animation that delays interaction.
- Every animation is cleaned up on unmount (Motion `useEffect` cleanup, GSAP `useGSAP`).
- Heavy libraries are imported on demand, never in the shared layout.

**Visual restrictions are also gone (DESIGN.md 3.3 and 3.4).** Gradients, gradient text, neon, glow,
glassmorphism, 3D scenes, shadows, emoji, any type family, any colour and any layout are allowed.
Only the ranked rules in DESIGN.md 1.3.1 remain: privacy 1, honesty 2, accessibility and motion
safety 3. Every remaining visual or interaction choice is rank 4 and free.

Motion lives in small client islands under `src/components/motion/`; Server Components stay the
default everywhere else.

## Content rules
- Facts come only from PROFILE.md. If something is missing, use a clearly marked TODO placeholder and ask.
- Lead with analyst identity (SQL, Excel, Python, business insight). Do not present Koushik as a full-stack engineer.
- Be honest about experience level. Say "entry-level". Do not oversell.
- Project and case study pages follow: problem, approach, tools, result, what I learned, links.
- Leave room for future analysis case studies (SQL analyses, Excel or dashboard work, insight write-ups) in /projects and /blog.

## Pages
1. / (Home): hero (name, title, one-line pitch, CTAs for resume and contact), featured projects, skills, CTA
2. /about: story, timeline, education, skills
3. /projects: filterable grid; /projects/[slug] case study
4. /blog and /blog/[slug] (MDX)
5. /experience (resume view, with PDF download)
6. /testimonials (hide the page until real testimonials exist)
7. /contact: validated form that sends email via Resend. No phone number shown.
8. /admin (protected): manage projects, posts, testimonials, messages
9. Custom 404 and loading states

## Skills, research and snippets (mandatory on every change)

Standing instruction from 2026-12-04. It applies to **every change request**, UI/UX or otherwise,
and it survives context compaction. Do all of it before deciding or writing code.

1. **Read the four docs:** `AGENTS.md`, `PROFILE.md`, `DESIGN.md`, `docs/UI-REFERENCES.md`.
2. **Load every project skill, every time.** Do not pick a subset and do not skip because the change
   looks small. The canonical set (Koushik's list, 2026-12-04):
   - **Design and UI:** `ui-ux-pro-max`, `ui-styling`, `design-system`, `web-design-guidelines`,
     `frontend-design`, `design-taste-frontend`, `ui-taste`
   - **Performance and Next.js:** `vercel-react-best-practices`, `vercel-composition-patterns`,
     `next-bundle-optimizer`
   - **Other:** `find-skills`, `grill-me`, `supabase-postgres-best-practices`, `agent-browser`,
     `caveman`, `design-mobile-apps`, `ios-design`, `figma`
   `design-system` and `grill-me` are not installed in this workspace: apply their intent manually
   (`UI-REFERENCES.md` 3.1), never pretend to load them. `caveman` loads but its voice stays off
   unless the developer asks for caveman mode. `opencode` and `report` are not part of this project
   set; use them only for OpenCode or bug-report questions. `extract-design-system` and the
   `prisma-*` skills are installed but outside the canonical set; use them only when their specific
   need appears.
3. **Research every site, every time.** Visit all of `docs/UI-REFERENCES.md` section 5.1 and 5.2
   (13 sites) plus the live official docs in section 8 (Next.js, shadcn, Tailwind, and Prisma when
   touched). Do not stop at the matching row; skim every site for the pattern class. Web research
   never needs permission.
4. **Read the snippets.** Read `docs/snippets/README.md` and the snippet files that match the
   pattern. The folder is Koushik's curated pick of online code: it is pre-approved research input,
   not suspect or off-limits. Take structure, behaviour and props; leave every visible word to
   `PROFILE.md`. Still rebuild in this stack, keep the demo copy out, and apply the ranked rules.
5. **Plan, then mix.** Compare skills, research and snippets, then build. Only ranks 1-3 in
   `DESIGN.md` 1.3.1 can reject an idea; rank 4 never does.
6. **After compaction or a resumed session, repeat steps 1-4 before touching code.** Losing context
   is not permission to skip.

Other triggers: start of a phase -> brainstorming, writing-plans, then executing-plans. End of a
phase -> verification-before-completion, then requesting-code-review. Any bug ->
systematic-debugging; find the cause before changing code. Skill conflict -> the higher
`DESIGN.md` rank wins.

This is deliberately heavy. It is the developer's explicit instruction, not a suggestion.

## UI/UX change rule (applies to every UI request, however small)
- Before any UI or UX change, read `docs/UI-REFERENCES.md` (mandatory, not optional background) and
  run the full mandatory skills/research/snippets step above. No subsets, no skips.
- Visit every reference site listed there (21st.dev, shadcn/ui, Magic UI, Aceternity UI, Kokonut UI,
  Eldora UI, Open source UI, Uiverse, HyperUI, Flowbite, FreeFrontend, CodePen, Untitled UI) and pull
  structure, interaction, colour, type and effect ideas. Nothing there is off-limits; rank 4 allows
  any style.
- Read the matching files in `docs/snippets/`. They are curated and pre-approved research input;
  rebuild rather than paste.
- Reference sites and snippets are reference only: do not install their libraries or paste their
  code unmodified. Rebuild with this project's stack and keep the demo copy out.
- The ranked rules in `DESIGN.md` 1.3.1 are the only limits: privacy 1, honesty 2, accessibility
  and motion safety 3. If a suggestion breaks rank 1–3, name the rank and offer an alternative.
  Rank 4 never blocks a suggestion.
- Verify with the gates in `docs/UI-REFERENCES.md` section 7: both themes, 375/768/1280px,
  keyboard and focus, reduced motion, no new dependencies, tsc and lint, then describe the result in
  words.
- After every UI change, also run the shadcn/ui setup audit in `docs/UI-REFERENCES.md` section 8 against
  the current official docs (https://ui.shadcn.com/docs/installation/next for this project, plus
  https://ui.shadcn.com/docs/components for any component touched). Confirm `components.json`, the
  `cn()` utility, `globals.css` theme variables and component dependencies still match, and add or update
  components through `npx shadcn@latest add`, not by hand-copying JSX.

## Stitch and design comparison (standing rule from 2026-12-05)

Stitch (Google Stitch MCP, `scripts/stitch-mcp-bridge.mjs`) is a **reference source only**, never a
design authority and never a replacement for planning.

- Plan first, from `PROFILE.md`, `DESIGN.md` and the current build. Write down the section's job,
  its content and its 375/768/1280 behaviour before consulting Stitch.
- Then generate or open a Stitch screen for the same section and compare it with that plan at all
  three widths, in both themes. Stitch renders single-width flat images; a mock proves a mood,
  not responsive density, scroll length or empty gutters.
- Adopt only what wins the comparison. Keep the current design, take the Stitch version, or mix the
  strongest parts of both. Every option is allowed; nothing is adopted because Stitch made it.
- Never replace a working structure wholesale on the strength of a Stitch mock. The last approved
  build is the baseline until a side-by-side comparison says otherwise, and the ranked rules in
  `DESIGN.md` 1.3.1 still bind.
- Rebuild in this stack; never paste Stitch HTML or install its libraries.

## Coding rules
- Server Components by default. Add "use client" only for animation, forms and interactive UI.
- Every form and every API input is validated with a Zod schema. Share schemas between client and server.
- Use Server Actions for mutations. Use Route Handlers only when needed.
- Use next/image for images and next/font for fonts. Add metadata to every page.
- Use shadcn/ui components before building custom ones. Other UI libraries are allowed when they clearly help; check the bundle cost first.
- Icons: lucide-react is the current set. Any icon library or emoji is allowed.
- Respect prefers-reduced-motion in every animation. Clean up GSAP in useEffect or useGSAP.
- Accessibility: semantic HTML, alt text, visible focus states, keyboard navigation.
- No secrets in code. Use environment variables. Never commit .env.
- Before using any Next.js 16 API, check the docs referenced at the top of this file. Do not guess APIs.

## Workflow rules
- Work in small phases. Do one phase at a time and stop for review.
- After each phase run: npx tsc --noEmit, npm run lint, npm run build. Fix all errors before finishing.
- The developer cannot show screenshots. Describe layout decisions in words; make big visual changes when asked and explain the result.
- Web research (official docs, reference sites, examples, changelogs) is pre-approved. Do it without asking; ask only before installing a package.
- Do not install new packages without asking.
- Commit after each approved phase with a clear message.

## Build phases
1. Foundation: design system via ui-ux-pro-max (written into globals.css tokens), fonts, theme provider, Lenis provider, navbar, footer, base layout
2. Home page (static at first; animation arrives in Phase 9), content from PROFILE.md
3. About, Experience, Testimonials pages (static)
4. Projects list and detail pages using local sample data from PROFILE.md
5. Contact page: form, Zod schema, Server Action, Resend, rate limit
6. Prisma schema + Neon connection; move projects, posts, testimonials to the database
7. Auth.js + admin dashboard (CRUD)
8. Blog with MDX
9. Animations: Motion first, then GSAP ScrollTrigger, one section at a time
10. SEO (metadata, sitemap.ts, robots.ts), Vercel Analytics, accessibility pass, final polish

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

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
Visual design (colors, fonts, layout, spacing, effects, animation) is free. DESIGN.md 3.3 allows
any style; the only fixed rules are its four safety rules (1.3.1: privacy, secrets, honesty,
accessibility). Prefer theme tokens in src/app/globals.css for anything reused.

Design system (tokens, type, spacing, radius, motion): see DESIGN.md. It describes the current
build and records decisions; it is not a style ban list.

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
- The public repo must never contain a phone number or personal email. Contact email comes from env var CONTACT_EMAIL.

## Animation policy (changed 2026-12-03, DESIGN.md 3.2 and 3.3)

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

**Visual restrictions are also gone (DESIGN.md 3.3).** Gradients, gradient text, neon, glow,
glassmorphism, 3D scenes, shadows, emoji, any type family, any colour and any layout are allowed.
Only the four safety rules in DESIGN.md 1.3.1 remain: privacy, secrets, honesty and accessibility.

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

## Skills: when to use which
- Start of every phase: brainstorming, then writing-plans. Use executing-plans to carry the plan out.
- Any visual or layout decision: ui-ux-pro-max (main design authority), plus ui-styling for Tailwind and shadcn styling.
  Pick whatever serves each page; a different look per page is allowed.
- Review of any UI work: web-design-guidelines.
- Any React or Next.js code: vercel-react-best-practices and vercel-composition-patterns.
- Bundle size and dev server issues: next-bundle-optimizer and next-dev-loop.
- Any error or unexpected behavior: systematic-debugging. Find the cause before changing code.
- End of every phase: verification-before-completion, then requesting-code-review.
- If a skill conflicts with the four safety rules in DESIGN.md 1.3.1, those rules win.

## UI/UX change rule (applies to every UI request, however small)
- Before any UI or UX change, read `docs/UI-REFERENCES.md`. It is mandatory reading, not optional background.
- Load these skills every time a UI change is requested: `ui-ux-pro-max` (design authority), `ui-styling`
  (Tailwind + shadcn mechanics), `web-design-guidelines` (compliance check), plus `design-taste-frontend`,
  `ui-taste` or `frontend-design` when the change touches taste, hierarchy or "make it look better".
- Also check the reference sites listed in `docs/UI-REFERENCES.md` (21st.dev, shadcn/ui, Magic UI,
  Aceternity UI, Kokonut UI, Eldora UI, Open source UI, Uiverse, HyperUI, Flowbite, FreeFrontend,
  CodePen, Untitled UI) for the specific pattern being changed. Pull structure, interaction, colour,
  type and effect ideas. Nothing there is off-limits now; `DESIGN.md` 3.3 allows any style.
- Those sites are reference only: do not install their libraries or paste their code unmodified.
  Rebuild the idea with this project's stack, and keep the demo copy out.
- The four safety rules in `DESIGN.md` 1.3.1 (privacy, secrets, honesty, accessibility) are the only
  hard limits. If a suggestion breaks one, say which one and offer an alternative.
- Verify with the gates in `docs/UI-REFERENCES.md` section 7: both themes, 375/768/1280px,
  keyboard and focus, reduced motion, no new dependencies, tsc and lint, then describe the result in
  words.
- After every UI change, also run the shadcn/ui setup audit in `docs/UI-REFERENCES.md` section 8 against
  the current official docs (https://ui.shadcn.com/docs/installation/next for this project, plus
  https://ui.shadcn.com/docs/components for any component touched). Confirm `components.json`, the
  `cn()` utility, `globals.css` theme variables and component dependencies still match, and add or update
  components through `npx shadcn@latest add`, not by hand-copying JSX.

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

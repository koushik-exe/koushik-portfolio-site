<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# PROJECT SPEC: Koushik C Portfolio

## Overview
Multi-page personal portfolio for Koushik C, a Data Analyst (SQL, Excel, Python) with an MBA in Business Analytics, targeting entry-level Data Analyst, Business Analyst and MIS Analyst roles. Audience: recruiters and hiring managers. The look should feel clean, credible and professional.

ALL content comes from `PROFILE.md`; read it before writing any copy and never invent facts. UI/UX is unrestricted: any colour, font, layout, spacing, effect, animation or interaction is allowed (DESIGN.md rank 4). Prefer theme tokens in `src/app/globals.css` for anything reused. Design system details (tokens, type, spacing, radius, motion) are in `DESIGN.md`, which describes the current build and records decisions; it is not a style ban list.

## Rule priority (do not reorder)
Ranked in `DESIGN.md` 1.3.1. A lower rank always wins. There is no fifth rule.

1. **Privacy — rank 1, top priority.** No phone number, personal email, home address or private contact detail in the public repo; contact email comes only from `CONTACT_EMAIL`. No secrets: keys, tokens, passwords and credentials live in env vars and are never committed. No real private data in screenshots, dashboards, chat mockups, tables or sample rows — use synthetic or anonymised data and label it. Privacy outranks design, speed and convenience.
2. **Honesty — rank 2.** Facts come from `PROFILE.md`. Never invent metrics, employers, dates, testimonials, clients, credentials or results. A missing fact is a TODO, not a guess. Entry-level stays entry-level. Decorative charts are labelled as illustration.
3. **Accessibility and motion safety — rank 3, technical gates.** Visible focus, keyboard access, alt text, WCAG 2.2 AA contrast in both themes, `prefers-reduced-motion` final state, content in the HTML before scripts, no scroll-jacking, no layout-shift animation, cleanup on unmount. Section-scoped pinning and custom cursors (fine-pointer only) are allowed with fallbacks. These gates can veto an implementation, never a look.
4. **Everything else — rank 4, free.** Any visual or interaction idea is allowed. Reject nothing for being too decorative, off-brand, generic or "not the current build".

## Tech stack (do not add or swap libraries without asking)
- Next.js App Router + TypeScript (src/ directory, alias `@/*`)
- Tailwind CSS + shadcn/ui (Radix, Nova preset) + lucide-react + next-themes
- Motion (UI animation), Three.js (home lanyard), Lenis (smooth scroll). GSAP/ScrollTrigger were removed and uninstalled.
- PostgreSQL (Neon) + Prisma, Auth.js (next-auth@beta, admin only), Zod + React Hook Form
- MDX via `@mdx-js/mdx` + `remark-gfm` for the blog; case studies are TSX components
- Resend (email), Upstash Ratelimit (spam protection)
- ESLint (jsx-a11y rules via eslint-config-next), Vitest (logic and Zod schemas), Playwright via `@playwright/test` (ad-hoc QA scripts under `scripts/qa/`; no runner config or CI suite)
- Deploy: GitHub + Vercel + Vercel Analytics

## Decisions already made (do not reverse)
- Cache Components is NOT enabled. Ignore the `next-cache-components-*` and `next-partial-prefetching-*` skills. Do not add `cacheComponents` to next.config.ts.
- Playwright is allowed for browser, accessibility and visual checks. Write Vitest tests for pure logic and Zod schemas.
- Ignore skills unrelated to a portfolio site: slides, banner-design, brand.
- No React Compiler.
- Prisma 7.10.1 is pinned (exact version, not `^`); do not upgrade to the Prisma 8 RC. Read `prisma.config.ts` and the Prisma skills before writing any schema or client code. Do not guess the setup.
- Web research is always allowed and never needs permission. Fetch official docs, reference sites, examples, changelogs and accessibility guidance proactively, and prefer live sources over memory. Research does not authorize installing a package, pasting third-party code unmodified, or committing secrets.

## Animation policy (changed 2026-12-03, DESIGN.md 3.2 and 3.3; rank 3.4)
Animation is **allowed** site-wide; no motion bans remain. Text effects (typing, scramble, split reveal, morph), count-ups, looping ambient motion, parallax, tilt, scroll-linked effects and page fades are all permitted. Do not refuse an animation because it "moves on text" or "loops". Correctness rules still bind every animation:

- `prefers-reduced-motion: reduce` renders the final state immediately — no exceptions.
- Content is in the HTML and readable before any script runs. Never hide text until an animation fires.
- No scroll-jacking or blocked navigation. CSS sticky and section-scoped pinning are allowed when scrolling, keyboard and reduced motion still work.
- No animation of layout properties that causes layout shift (CLS stays under 0.1).
- Custom cursors only as an enhancement on fine-pointer devices; off for touch and reduced motion. No animation that delays interaction.
- Every animation is cleaned up on unmount (Motion `useEffect` cleanup, Three.js renderer/RAF/listeners, Lenis, timers and observers).
- Heavy libraries are imported on demand, never in the shared layout.

**Visual restrictions are also gone (DESIGN.md 3.3 and 3.4).** Gradients, gradient text, neon, glow, glassmorphism, 3D scenes, shadows, emoji, any type family, any colour and any layout are allowed. Only the ranked rules in `DESIGN.md` 1.3.1 remain (privacy 1, honesty 2, accessibility and motion safety 3); every remaining visual or interaction choice is rank 4 and free.

Motion lives in small client islands under `src/components/motion/`, `src/components/home/` and `src/components/blog/`; Server Components stay the default everywhere else.

## Content rules
- Facts come only from `PROFILE.md`. If something is missing, use a clearly marked TODO placeholder and ask.
- Lead with analyst identity (SQL, Excel, Python, business insight). Do not present Koushik as a full-stack engineer.
- Be honest about experience level: say "entry-level". Do not oversell.
- Project and case study pages follow: problem, approach, tools, result, what I learned, links.
- Leave room for future analysis case studies (SQL analyses, Excel or dashboard work, insight write-ups) in `/projects` and `/blog`.

## Pages
1. `/` (Home): cover with identity copy and 3D lanyard, practical band, proof ledger, selected work, toolkit, record and ink contact card; conditional resume CTA
2. `/about`: profile story, experience/skills/education sections, skills matrix and closing contact band
3. `/projects`: filter-dock bento archive; `/projects/[slug]` case study (TSX)
4. `/blog` and `/blog/[slug]` (MDX via @mdx-js/mdx + remark-gfm)
5. `/experience`: role cards with filters and summary; conditional resume link when `RESUME_URL` is set
6. `/testimonials`: present at `/testimonials` but unlinked and noindex until a published+consented quote exists
7. `/contact`: validated form that sends email via Resend; no phone number shown
8. `/admin` (protected): manage projects, posts, testimonials, messages and site status
9. Custom 404 (global-not-found and public not-found); no loading.tsx files currently

## Skills, research and snippets (agent decides)
The agent decides what each prompt needs. Before starting, plan the task, then choose the docs, skills, research, snippets and tools that fit it. There is no required reading list, no required skill list and no site sweep: load a skill only when the prompt needs it, otherwise leave it unloaded.

- **Read `TABLE-OF-CONTENTS.md` first** for `AGENTS.md`, `DESIGN.md`, `PROFILE.md`, `README.md` and `docs/STATUS.md`: use its line ranges to open only the section you need instead of loading a whole file or repeatedly searching for where wording lives. If a line number looks stale (the TOC is a dated snapshot), verify with a targeted heading search; for code or other files, still search directly.
- The lists in `docs/UI-REFERENCES.md`, `docs/snippets/` and the available skill set are a toolbox, not a checklist. Use the parts that fit, skip the rest.
- Read `PROFILE.md` for facts and `DESIGN.md` for the current build when the task touches them; facts still come only from `PROFILE.md`, and the ranked rules in `DESIGN.md` 1.3.1 still apply.
- Web research is allowed whenever the agent thinks it helps and never requires permission. Research never authorizes installing a package or pasting third-party code unmodified.
- After compaction, reload only what the current task needs. Losing context is not a reason to re-run anything, and it is not permission to guess facts or skip relevant context.
- Phase and bug triggers are suggestions the agent applies when they fit, not a sequence to replay every time: start of a phase -> brainstorming, writing-plans, executing-plans; end of a phase -> verification-before-completion, requesting-code-review; any bug -> systematic-debugging (find the cause before changing code); skill conflict -> the higher `DESIGN.md` rank wins.

## UI/UX change rule
- The agent decides which docs, skills, sites and snippets a UI change needs and reads or loads only what it judges useful. No list is mandatory.
- Reference sites and snippets are reference only: do not install their libraries or paste their code unmodified. Rebuild with this project's stack and keep the demo copy out.
- The ranked rules in `DESIGN.md` 1.3.1 are the only limits: privacy 1, honesty 2, accessibility and motion safety 3. If a suggestion breaks rank 1–3, name the rank and offer an alternative. Rank 4 never blocks a suggestion.
- When the change is substantial, verify with the gates in `docs/UI-REFERENCES.md` section 7: both themes, 375/768/1280px, keyboard and focus, reduced motion, no new dependencies, tsc and lint, then describe the result in words.
- When the change touches shadcn components or theme variables, run the shadcn/ui setup audit in `docs/UI-REFERENCES.md` section 8. Confirm `components.json`, the `cn()` utility, `globals.css` theme variables and component dependencies still match, and add or update components through `npx shadcn@latest add`, not by hand-copying JSX.

## Stitch and design comparison (standing rule from 2026-12-05)
Stitch (Google Stitch MCP, `scripts/stitch-mcp-bridge.mjs`) is a **reference source only**, never a design authority and never a replacement for planning.

- Plan first, from `PROFILE.md`, `DESIGN.md` and the current build. Write down the section's job, its content and its 375/768/1280 behaviour before consulting Stitch.
- Then generate or open a Stitch screen for the same section and compare it with that plan at all three widths, in both themes. Stitch renders single-width flat images; a mock proves a mood, not responsive density, scroll length or empty gutters.
- Adopt only what wins the comparison. Keep the current design, take the Stitch version, or mix the strongest parts of both. Every option is allowed; nothing is adopted because Stitch made it.
- Never replace a working structure wholesale on the strength of a Stitch mock. The last approved build is the baseline until a side-by-side comparison says otherwise, and the ranked rules in `DESIGN.md` 1.3.1 still bind.
- Rebuild in this stack; never paste Stitch HTML or install its libraries.
- Mandatory mechanics live in `docs/STITCH-WORKFLOW.md`; log every successful run, with its verbatim prompt, in `docs/STITCH-RUNS.md`. A generated screen resource is not a project canvas instance: attach it with `npm run stitch:attach -- --project <id> --screen <resource>` and require `list_screens` **and** `get_project` to agree before claiming it is saved.

### Review gate and massive briefs (owner instruction, 2026-12-07)
- Give Stitch a **massive brief**, not a layout recipe: the section's job, exact facts and copy, the approved reference design (for home sections, "The Analyst Stack"), the site's tokens and type system, both theme surfaces, 375/768/1280 behaviour, motion intent and the quality bar. Do not shrink the brief with arbitrary "max N" or "only this layout" limits. Only privacy, honesty and accessibility/motion safety constrain the design.
- Every Stitch exploration is a **design review**, not an implementation step. After generating, download each candidate screenshot to a clearly named review folder, and list every PNG path in the reply. Do not edit `src/`, do not pick a winner on the owner's behalf, and do not implement until the owner replies with the chosen file or screen.
- After the owner chooses, log the run in `docs/STITCH-RUNS.md` with the verbatim prompt, the screen resource, attach/verify result, and what was adopted or rejected. Then implement.

## Coding rules
- Server Components by default. Add "use client" only for animation, forms and interactive UI.
- Every form and every API input is validated with a Zod schema, shared between client and server.
- Use Server Actions for mutations. Use Route Handlers only when needed.
- Use next/image for images and next/font for fonts. Add metadata to every page.
- Use shadcn/ui components before building custom ones. Other UI libraries are allowed when they clearly help; check the bundle cost first.
- Icons: lucide-react is the current set. Any icon library or emoji is allowed.
- Respect prefers-reduced-motion in every animation. Clean up effects, timers, observers, Three.js and Lenis instances on unmount (GSAP is not installed).
- Accessibility: semantic HTML, alt text, visible focus states, keyboard navigation.
- No secrets in code. Use environment variables. Never commit `.env`.
- Before using any Next.js 16 API, check the docs referenced at the top of this file. Do not guess APIs.

## To-do list rule (every task, owner instruction)
Applies to every task in any repo: code, design, docs, research, reviews and bug fixes.
- **Start with a list.** Before doing the work, write a short To-do list of concrete, verifiable steps. Use the OpenCode to-do list when the tool is available; if it is not exposed in the session, keep the same checklist in the task notes. One list per task, one item per step.
- **Tick items one by one.** Mark each item complete the moment it is actually finished, in order — not in a batch at the end. If scope changes, add, edit or remove items so the list still matches the work.
- **Reset when done.** After the last item is ticked (or the task is closed or dropped), clear the list so it is empty before the next task starts. Never carry a finished list into a new task.
- Keep items short, specific and outcome-based (for example "Fix X", "Run lint"), not vague phases. The list tracks progress; it is not part of the deliverable.

## Workflow rules
- Work in small phases. Do one phase at a time and stop for review.
- After each phase run `npx tsc --noEmit`, `npm run lint` and `npm run build`. Fix all errors before finishing.
- The developer cannot show screenshots. Describe layout decisions in words; make big visual changes when asked and explain the result.
- Web research (official docs, reference sites, examples, changelogs) is pre-approved. Do it without asking; ask only before installing a package. Do not install new packages without asking.
- Commit after each approved phase with a clear message.

## Build phases (historical roadmap; completed)
The list below records the original phase plan; the build has moved past it. Current state is in `docs/STATUS.md`.

1. Foundation: design system via ui-ux-pro-max (written into globals.css tokens), fonts, theme provider, Lenis provider, navbar, footer, base layout
2. Home page (static at first; animation arrives in Phase 9), content from PROFILE.md
3. About, Experience, Testimonials pages (static)
4. Projects list and detail pages using local sample data from PROFILE.md
5. Contact page: form, Zod schema, Server Action, Resend, rate limit
6. Prisma schema + Neon connection; move projects, posts, testimonials to the database
7. Auth.js + admin dashboard (CRUD)
8. Blog with MDX
9. Animations: Motion first; GSAP ScrollTrigger was later retired from the home page and uninstalled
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

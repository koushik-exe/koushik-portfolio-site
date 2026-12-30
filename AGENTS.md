<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Koushik C Portfolio

## 1. Project Overview

Build and maintain a professional, multi-page portfolio for Koushik C.

**Purpose:** Present skills, experience, projects and business-analysis capabilities to recruiters and hiring managers.

**Identity:** Entry-level Data Analyst / Business Analyst / MIS Analyst with an MBA in Business Analytics (SQL, Excel, Python, business insight). Never present Koushik as a full-stack engineer.

- `PROFILE.md` is the only source of personal facts; read it before writing any copy.
- Never invent experience, achievements, metrics, credentials, employers, dates, testimonials or results.
- `DESIGN.md` describes the current design system and records decisions; it is not a style ban list.
- Prefer theme tokens in `src/app/globals.css` for anything reused.
- Use the existing project architecture and conventions; inspect the real code before assuming.

## 2. Rule Priority

Ranked in `DESIGN.md` 1.3.1. A lower rank always wins. There is no fifth rule.

1. **Privacy and security — rank 1, top priority.** No phone number, personal email, home address or private contact detail in the public repo; contact email comes only from `CONTACT_EMAIL`. No secrets: keys, tokens, passwords and credentials live in env vars and are never committed. No real private data in screenshots, dashboards, chat mockups, tables or sample rows — use synthetic or anonymised data and label it. Privacy outranks design, speed and convenience.
2. **Honesty — rank 2.** Facts come only from `PROFILE.md`. Never invent metrics, employers, dates, testimonials, clients, credentials or results. A missing fact is a TODO, not a guess. Entry-level stays entry-level. Decorative charts are labelled as illustration.
3. **Accessibility and motion safety — rank 3, technical gates.** Visible focus, keyboard access, alt text, WCAG 2.2 AA contrast in both themes, `prefers-reduced-motion` final state, content in the HTML before scripts, no scroll-jacking, no layout-shift animation, cleanup on unmount. Section-scoped pinning and custom cursors (fine-pointer only) are allowed with fallbacks. These gates can veto an implementation, never a look.
4. **Everything else — rank 4, free.** Any visual or interaction idea is allowed. Reject nothing for being too decorative, off-brand, generic or "not the current build"; there are no style bans. Design is fully free as long as ranks 1–3 hold.

## 3. Technology Stack

Use the existing project stack (do not add or swap libraries without asking):

- Next.js App Router + TypeScript (`src/` directory, alias `@/*`)
- Tailwind CSS + shadcn/ui (Radix, Nova preset) + lucide-react + next-themes
- Motion (UI animation), Three.js (home lanyard), Lenis (smooth scroll). GSAP/ScrollTrigger were removed and uninstalled.
- PostgreSQL (Neon) + Prisma, Auth.js (next-auth@beta, admin only), Zod + React Hook Form
- MDX via `@mdx-js/mdx` + `remark-gfm` for the blog; case studies are TSX components
- Resend (email), Upstash Ratelimit (spam protection)
- ESLint (jsx-a11y rules via eslint-config-next), Vitest (pure logic and Zod schemas), Playwright via `@playwright/test` (ad-hoc QA scripts under `scripts/qa/`; no runner config or CI suite)
- Deploy: GitHub + Vercel + Vercel Analytics

Rules and fixed decisions (do not reverse):

- Inspect `package.json` and `package-lock.json` before any dependency change. Do not install, replace or upgrade packages without owner approval.
- **Prisma 7.10.1 is pinned** (exact version, not `^`); do not upgrade to the Prisma 8 RC. Read `prisma.config.ts` and the Prisma skills before writing any schema or client code. Do not guess the setup.
- **Cache Components is NOT enabled.** Do not add `cacheComponents` to `next.config.ts`; ignore the `next-cache-components-*` and `next-partial-prefetching-*` skills.
- **React Compiler is disabled.** **GSAP is retired.**
- Next.js 16: read the relevant guide in `node_modules/next/dist/docs/` before using any Next.js API. Do not guess APIs.
- Follow installed package versions and official documentation.
- Preserve existing architectural decisions unless a change is justified and approved.
- Web research is always allowed and never needs permission; prefer live official sources. Research never authorizes installing a package, pasting third-party code unmodified, or committing secrets.

## 4. Project Information

Pages:

1. `/` (Home): cover with identity copy and 3D lanyard, practical band, proof ledger, selected work, toolkit, record and ink contact card; conditional resume CTA
2. `/about`: profile story, experience/skills/education sections, skills matrix and closing contact band
3. `/projects`: filter-dock bento archive; `/projects/[slug]`: case study (TSX)
4. `/blog` and `/blog/[slug]`: MDX via @mdx-js/mdx + remark-gfm
5. `/experience`: role cards with filters and summary; conditional resume link when `RESUME_URL` is set
6. `/testimonials`: present at `/testimonials` but unlinked and noindex until a published + consented quote exists
7. `/contact`: validated form that sends email via Resend; no phone number shown
8. `/admin` (protected): manage projects, posts, testimonials, messages and site status
9. Custom 404 (global-not-found and public not-found); no `loading.tsx` files currently

Inspect the actual routes and code before making assumptions. Use `PROFILE.md` for content and `docs/STATUS.md` for implementation status.

## 5. Content Rules

- Facts come only from `PROFILE.md`. If something is missing, use a clearly marked TODO placeholder and ask. Never invent facts.
- Lead with analyst identity (SQL, Excel, Python, business insight). Do not present Koushik as a full-stack engineer.
- Be honest about experience level: say "entry-level". Do not oversell.
- Decorative charts must be labelled as illustration.
- Project and case study pages follow: problem, approach, tools, result, what I learned, links.
- Leave room for future analysis case studies (SQL analyses, Excel or dashboard work, insight write-ups) in `/projects` and `/blog`.
- No real private data in screenshots, dashboards, chat mockups, tables or sample rows — use synthetic or anonymised data and label it.

## 6. Design and UI/UX Standards

All design and interaction choices are rank 4 and free: any colour, font, type family, layout, spacing, effect, gradient, gradient text, neon, glow, glass, shadow, 3D scene, emoji or interaction is allowed. Do not refuse an idea for being too decorative, off-brand, generic or "not the current build".

Aim for professional, contemporary and distinctive work:

- strong visual hierarchy, excellent typography, intentional colour, balanced spacing and composition
- consistent design language across pages without making every section look identical
- meaningful interactions and responsive layouts
- clear content presentation; never sacrifice usability for decoration
- explore alternative layouts and visual directions when appropriate
- keep small UI fixes small; do not redesign unrelated components without a reason

Use `DESIGN.md` as the current design reference and the ranks in Section 2 as the only limits.

## 7. Accessibility and Motion

Animation is **allowed** site-wide; no motion bans remain. Text effects (typing, scramble, split reveal, morph), count-ups, looping ambient motion, parallax, tilt, scroll-linked effects and page fades are all permitted. Do not refuse an animation because it "moves on text" or "loops".

Correctness rules still bind every animation and UI:

- Semantic HTML, accessible components, keyboard navigation, visible focus states, alt text, WCAG 2.2 AA contrast in both themes.
- `prefers-reduced-motion: reduce` renders the final state immediately — no exceptions.
- Content is in the HTML and readable before any script runs. Never hide text until an animation fires.
- No scroll-jacking or blocked navigation. CSS sticky and section-scoped pinning are allowed when scrolling, keyboard and reduced motion still work.
- No animation of layout properties that causes layout shift (CLS stays under 0.1).
- Custom cursors only as a fine-pointer enhancement, off for touch and reduced motion. No animation that delays interaction.
- Every animation, listener, timer, observer, Three.js renderer/RAF and Lenis instance is cleaned up on unmount.
- Heavy libraries are imported on demand, never in the shared layout.
- Motion lives in small client islands under `src/components/motion/`, `src/components/home/` and `src/components/blog/`; Server Components stay the default everywhere else.
- Provide appropriate mobile and touch-device behaviour.

## 8. Planning and Execution

Before implementing a task:

1. Understand the request.
2. Inspect the relevant files and existing behaviour.
3. Identify affected components, files and dependencies.
4. Determine risks and requirements.
5. Create a plan sized to the task.

Adapt planning to task complexity:

- **Simple tasks:** work directly.
- **Medium tasks:** create a short plan.
- **Large tasks:** create a detailed plan and track progress.
- **Architectural changes:** evaluate alternatives and obtain owner approval when necessary.

Never perform unnecessary planning or documentation loading.

### Agent Orchestration

Use specialist agents when they add meaningful value (planner, architect, researcher, frontend/backend developer, UI/UX designer, accessibility specialist, security reviewer, code reviewer, QA engineer, performance specialist, documentation specialist). Choose the roles and number of agents according to task complexity and available capabilities; do not force every role into every task. The main agent coordinates, may implement, and owns final delivery. Never claim an agent ran work or completed verification it did not; avoid duplicate work and conflicting file edits.

## 9. Skills and Research

- Inspect available skills before choosing; load a skill only when the prompt needs it. Leave unrelated skills and docs unloaded.
- Read only the documentation the task needs. `TABLE-OF-CONTENTS.md` indexes `AGENTS.md`, `DESIGN.md`, `PROFILE.md`, `README.md` and `docs/STATUS.md`; use it to open only the section you need, and verify with a heading search if a line number looks stale.
- The lists in `docs/UI-REFERENCES.md`, `docs/snippets/` and the available skill set are a toolbox, not a checklist. Use the parts that fit.
- Read `PROFILE.md` for facts and `DESIGN.md` for the current build when the task touches them; facts still come only from `PROFILE.md`, and the ranked rules in `DESIGN.md` 1.3.1 still apply.
- Research technical problems when needed and prefer official sources; use official documentation for uncertain or version-sensitive APIs when available. Web research never authorizes installing packages or pasting third-party code.
- Treat external code and designs as references, not material to copy blindly.
- After compaction, reload only what the current task needs; do not guess facts or skip relevant context.
- Phase and bug triggers are suggestions the agent applies when they fit (e.g. bug -> find the cause before changing code). On skill conflict, the higher `DESIGN.md` rank wins.

## 10. UI/UX Development Workflow

For substantial UI changes:

1. Inspect the existing implementation.
2. Identify design weaknesses and content/layout requirements.
3. Explore suitable design directions.
4. Implement the selected direction.
5. Review visual quality and responsiveness.
6. Verify accessibility and functionality.

For small UI changes, use a lightweight process. Do not redesign unrelated components without a reason. Preserve existing functionality unless the task requires changing it.

Verification gates: `docs/UI-REFERENCES.md` section 7 (both themes, 375/768/1280px, keyboard and focus, reduced motion, no new dependencies, tsc and lint). When the change touches shadcn components or theme variables, run the shadcn/ui setup audit in section 8: confirm `components.json`, the `cn()` utility, `globals.css` theme variables and component dependencies still match; add or update components through `npx shadcn@latest add`, not by hand-copying JSX. Describe the result in words.

## 11. Google Stitch Workflow

Google Stitch (Google Stitch MCP, `scripts/stitch-mcp-bridge.mjs`) is a design exploration and reference source only, never a design authority or implementation step.

- Plan first from `PROFILE.md`, `DESIGN.md` and the current build: write the section's job, content and 375/768/1280 behaviour before consulting Stitch.
- Give Stitch a **massive brief**, not a layout recipe: the section's job, exact facts and copy, the approved reference design (for home sections, "The Analyst Stack"), the site's tokens and type system, both theme surfaces, 375/768/1280 behaviour, motion intent and the quality bar. Do not shrink it with arbitrary "max N" or "only this layout" limits; only ranks 1–3 constrain the design.
- Compare generated screens with the plan at all three widths and both themes. Stitch renders single-width flat images: a mock proves a mood, not responsive density, scroll length or empty gutters.
- Adopt only what wins the comparison: keep the current design, take the Stitch version, or mix the strongest parts. Never replace a working structure wholesale because a mock looks nice; the last approved build is the baseline.
- Rebuild in this stack; never paste Stitch HTML or install its libraries.
- **Review gate:** every Stitch exploration is a design review, not an implementation step. Download each candidate screenshot to a clearly named review folder, list every PNG path in the reply, do not edit `src/`, do not pick a winner on the owner's behalf, and do not implement until the owner replies with the chosen file or screen.
- After the owner chooses, log the run in `docs/STITCH-RUNS.md` with the verbatim prompt, the screen resource, attach/verify result, and what was adopted or rejected. Then implement.
- Mandatory mechanics live in `docs/STITCH-WORKFLOW.md`: attach with `npm run stitch:attach -- --project <id> --screen <resource>`, and require `list_screens` **and** `get_project` to agree before claiming a screen is saved.

## 12. Coding Standards

- Server Components by default. Add "use client" only for animation, forms and interactive UI.
- Use TypeScript properly; avoid unnecessary abstractions and duplicated code; keep components maintainable and reusable; protect existing functionality.
- Every form and every API input is validated with a Zod schema, shared between client and server.
- Use Server Actions for mutations; use Route Handlers only when needed.
- Use `next/image` for images and `next/font` for fonts. Add metadata to every page.
- Use shadcn/ui components before building custom ones. Other UI libraries are allowed when they clearly help; check the bundle cost first. `lucide-react` is the current icon set; any icon library or emoji is allowed.
- Handle loading, errors and empty states.
- Respect `prefers-reduced-motion` in every animation and clean up effects, timers, observers, Three.js and Lenis instances on unmount (GSAP is not installed).
- Accessibility: semantic HTML, alt text, visible focus states, keyboard navigation.
- No secrets in code. Use environment variables. Never commit `.env`.
- Check the installed Next.js docs before using any Next.js API. Never guess framework APIs.

## 13. Security

- Never expose API keys, tokens, credentials, private contact details or real private data.
- Never commit `.env` or secret files. Contact email comes only from `CONTACT_EMAIL`.
- Validate all external input with Zod; rate-limit forms and APIs (existing Upstash Ratelimit setup).
- Protect `/admin` routes and all admin operations: Auth.js admin-only access plus authorization checks on every admin action/route.
- Review security and privacy implications before changing authentication, data handling, schema or API code.
- No real private data in demonstrations, screenshots, mockups, tables or sample rows.
- Do not edit `.gitignore` unless asked; keep secrets and untracked private files out of the repo and out of commits.

## 14. Testing and Verification

Choose verification according to the change. Available checks:

- TypeScript: `npx tsc --noEmit`
- Lint: `npm run lint`
- Build: `npm run build`
- Unit tests: Vitest (pure logic and Zod schemas)
- Browser QA: Playwright via `@playwright/test` with ad-hoc scripts under `scripts/qa/`

For significant changes verify functionality, type safety, accessibility, responsive behaviour (desktop/tablet/mobile, both themes), existing functionality and errors/edge cases. Fix all tsc, lint and build errors before finishing. Do not claim successful verification without actually running the relevant checks; report failures and incomplete checks honestly. The developer cannot show screenshots, so describe visual outcomes in words.

## 15. Git and Change Management

- **The owner performs all `git commit` and `git push` manually.** Agents do not run `git commit`, `git push`, tag, or any history-changing command unless the owner explicitly asks in the current message.
- Agents may run read-only Git commands (`git status`, `git diff`, `git log`) and must inspect `git status` before modifying files.
- Preserve unrelated user changes and untracked files; keep modifications within the requested scope; do not overwrite existing work.
- Never run destructive Git operations (`reset --hard`, `clean`, force push, branch deletion, history rewrite) without explicit owner approval.
- Do not edit `.gitignore` unless asked; never add secrets or `.env` to it or to the repo. Recommend a `.gitignore` change to the owner when a new secret/artifact pattern should be ignored.
- When the owner asks for a commit or message, use a clear, accurate commit message. (The Next.js feedback block below mentions committing `AGENTS.md` with your work; just leave the block intact for the owner to commit.)

## 16. Documentation

Keep documentation accurate and useful. Update relevant docs when architecture, setup, workflows or significant functionality change. Avoid unnecessary documentation files and duplicated instructions.

- `PROFILE.md` — personal facts (source of truth)
- `DESIGN.md` — design system and dated design decisions
- `docs/STATUS.md` — current project status and launch blockers
- `TABLE-OF-CONTENTS.md` — index and line ranges for the main docs (update when files change)
- `README.md` — human-facing overview, setup and checks
- `docs/UI-REFERENCES.md` — UI references, verification gates (section 7) and shadcn audit (section 8)
- `docs/STITCH-WORKFLOW.md`, `docs/STITCH-RUNS.md`, `docs/MCP-STITCH.md` — Stitch procedure, run log and MCP setup
- `docs/LAUNCH.md` — launch runbook
- `docs/snippets/` — optional reference snippets

There is no `docs/ARCHITECTURE.md` currently; add one only if the project genuinely needs it. Do not treat historical roadmaps as current implementation status; current state lives in `docs/STATUS.md`.

## 17. Communication and Delivery

Before starting substantial work, explain the plan when owner review is needed. During execution, communicate important discoveries, report blockers, ask when requirements are genuinely ambiguous, do not silently change scope, and do not repeatedly request approval for already-authorized work.

At completion, report:

1. What changed.
2. Files modified.
3. Important implementation decisions.
4. Tests and checks performed, with results.
5. Remaining issues or open questions.

Be concise, accurate and transparent.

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

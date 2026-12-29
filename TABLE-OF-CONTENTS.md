# Table of Contents — Koushik C Portfolio

> **Snapshot: 2026-12-26.** Line numbers and byte sizes below were computed from the files on this date, after the six-file condensing pass. Line numbers **drift** whenever a file is edited; heading titles are the stable anchors. If a line looks off, re-check with search (for example `Select-String '^#{1,6} ' DESIGN.md` or grep for the heading text) before trusting it.

**How to use this file:** read this TOC first, then open only the line range you need (`Read` with `offset`/`limit`, or an equivalent) instead of loading a whole document. Rules live in `AGENTS.md`, facts live in `PROFILE.md`; open `DESIGN.md` ranges only as the task requires.

## AGENTS.md — agent rules and project spec
`AGENTS.md` · **209 lines** · 26,787 bytes — Binding workflow, rules, stack and content spec for AI agents; read before any change. Every heading, including the two auto-inserted `next dev` blocks, is listed.

| Lines | Section | What it covers |
|---|---|---|
| 3-10 | This is NOT the Next.js you know | Auto-generated `next dev` block: read bundled Next.js docs before coding |
| 11-207 | PROJECT SPEC: Koushik C Portfolio | Document title (H1) for the project spec; scope runs to EOF |
| 13-17 | Overview | Portfolio purpose, audience, PROFILE.md facts, DESIGN.md freedom |
| 18-25 | Rule priority (do not reorder) | Ranked rules 1-4: privacy, honesty, accessibility/motion safety, free |
| 26-35 | Tech stack (do not add or swap libraries without asking) | Approved stack and libraries; ask before adding or swapping |
| 36-43 | Decisions already made (do not reverse) | Fixed decisions: no Cache Components, Prisma 7.10.1 pin, no React Compiler, research allowed |
| 44-58 | Animation policy (changed 2026-12-03, DESIGN.md 3.2 and 3.3; rank 3.4) | Animation allowed site-wide; correctness gates for reduced motion, HTML-first, cleanup |
| 59-65 | Content rules | Content rules: PROFILE facts only, analyst identity, entry-level honesty, case-study order |
| 66-76 | Pages | Route list: home, about, projects, blog, experience, testimonials, contact, admin, 404 |
| 77-86 | Skills, research and snippets (agent decides) | Read TABLE-OF-CONTENTS.md first; agent picks docs/skills/snippets; toolbox not checklist; compaction guidance |
| 87-93 | UI/UX change rule | Agent-driven UI decisions, verification gates, shadcn audit references |
| 94-108 | Stitch and design comparison (standing rule from 2026-12-05) | Stitch is reference only: plan, massive brief, compare, attach/verify, log runs |
| 104-108 | Review gate and massive briefs (owner instruction, 2026-12-07) | Review gate: design review only, owner picks candidate, then log and implement |
| 109-120 | Coding rules | Coding rules: server-first, Zod validation, Server Actions, shadcn, accessibility, secrets |
| 121-129 | To-do list rule (every task, owner instruction) | Every task: two synced lists (file `task-todo.md` + OpenCode CLI `todowrite`), tick items one by one, reset both to empty when done |
| 130-167 | Agent team workflow (owner instruction, 2026-12-29) | General 30-agent / 5-phase roster, main-agent-as-CEO operating model, ongoing subagent chat and same-session follow-ups, always-all-30 rule (no tiers), split-big-task planning/editing, low-context chat protocol, ledger and exit gates |
| 133-140 | The 30-agent roster (5 phases) | Phase 1-5 agent numbers, names and responsibilities |
| 141-149 | Operating model: main agent is CEO, subagents do all the work | Main agent monitors, delegates, chats with subagents and owns gates; never executes; follow-ups go to the same subagent/session; subagents carry all planning, implementation, review, testing, docs, Git and audit work |
| 150-157 | How many phases and agents to use (always all 30, split big tasks) | Every task runs all 30 roles across all five phases; no tiers or dropped roles; never one planner — big tasks split into several parts with separate planning, editing, review and verification agents |
| 158-166 | How the agents work (low-context chat protocol) | Scoped briefs, short reports, session reuse, writers vs readers, waves, severity loops, ledger, exit gates |
| 168-174 | Workflow rules | Workflow: phases, tsc/lint/build checks, no screenshots, dependency permission, commits |
| 175-190 | Build phases (historical roadmap; completed) | Original 10-phase roadmap, kept as history; current state in STATUS.md |
| 191-209 | Report Next.js feedback | Auto-inserted `next dev` feedback pass instructions |

## DESIGN.md — design system and decisions
`DESIGN.md` · **723 lines** · 118,484 bytes — Current design system, binding rules in 1.3.1 and dated decision record; tokens live in `src/app/globals.css`.

All 26 `##` sections are listed. `###` subsections are itemised for sections 0–6, 17, 19, 20.1, 21.1 and 25 (the long or dense sections); sections 7–16 and 18 have only one-to-three-line subsections, so read the whole `##` range and use the row summary. Sections 22–24 have no subsections.

| Lines | Section | What it covers |
|---|---|---|
| 1-723 | Design System: Koushik C Portfolio | Document title; summary, version 4.0, version-ID note (old 3.x refs are history IDs) |
| 9-37 | 0. How to use this file | Reading guide for developer/agent, file map, order of authority |
| 10-11 | 0.1 For the developer (Koushik) | For Koushik: read sections 1-2, update file when patterns settle |
| 12-13 | 0.2 For the coding agent | For the agent: choose what to read; only 1.3.1 binds; describe visuals |
| 14-28 | 0.3 File map | File map table: AGENTS, PROFILE, DESIGN, STATUS, UI-REFERENCES, tokens, fonts |
| 29-37 | 0.4 Order of authority | Seven-level authority order; ranked rules outrank workflow and current build |
| 38-86 | 1. Direction | Current quiet editorial / Swiss-minimal direction; other directions allowed |
| 40-41 | 1.1 Audience | Audience: recruiters and hiring managers; ten-second skim priorities |
| 42-52 | 1.2 Personality | Personality table: calm, precise, plain-spoken, structured, honest, technical |
| 53-54 | 1.3 Design freedom (3.3, 2026-12-03) | All visual and motion choices allowed; current build descriptions are not bans |
| 55-81 | 1.3.1 Rule priority (3.4, 2026-12-04) | Binding ranked rules: privacy, honesty, accessibility and motion safety, then free |
| 82-83 | 1.4 Design principles | Non-binding principles: content first, structure over decoration, legibility, honesty |
| 84-86 | 1.5 Reference feel (in words) | Reference feel in words: printed annual report, data-tool documentation |
| 87-167 | 2. Color | Colour guidance, token primitives, light/dark palettes, contrast measurements |
| 89-90 | 2.1 Light theme (`:root`) | Light theme `:root` defaults and mirrored sidebar tokens |
| 91-125 | 2.2 Dark theme (`.dark`) | Dark theme `.dark` overrides plus shared token table |
| 126-127 | 2.3 Status tokens | Success and warning status colours for both themes |
| 128-152 | 2.4 Contrast measurements | WCAG contrast ratio table and measurement notes |
| 153-154 | 2.5 Color rules | Colour rules: semantic tokens, both themes, never colour-only meaning |
| 155-156 | 2.6 Surfaces and elevation | Surface levels and elevation: page, raised, overlay |
| 157-158 | 2.7 Theme behavior | Theme switching, persistence, no flash, tokenised theme-color |
| 159-160 | 2.8 Color rationale (evidence and limits) | Colour research basis, limits, chart colour-vision known issue, sources |
| 161-167 | 2.9 Page surface (Grainient, 2026-12-05) | Grainient WebGL page surface: presets, parameters, fallbacks, contrast, cleanup |
| 168-210 | 3. Typography | Typography: families, type scale, rules, heading hierarchy, number/date formats |
| 169-170 | 3.1 Families | Source Serif 4, Inter and JetBrains Mono via next/font |
| 171-195 | 3.2 Type scale | Full type scale table: desktop/mobile sizes, weights, line heights, tracking |
| 196-197 | 3.3 Typography rules | Type guidance and current habits; curly quotes, en dashes, tabular numbers |
| 198-199 | 3.4 Hierarchy on a page | One h1 per page; heading levels in order; style with classes |
| 200-210 | 3.5 Writing numbers and dates | Formatting table for date ranges, years, percentages, scores, counts |
| 211-231 | 4. Spacing | Spacing: 4px base, scale, section padding, vertical rhythm, breakpoints |
| 212-213 | 4.1 Base unit | 4px base unit and current spacing scale values |
| 214-215 | 4.2 Spacing scale in use | Named spacing steps and their typical uses |
| 216-217 | 4.3 Section padding | Section padding: 96px mobile, 128px from 640px |
| 218-219 | 4.4 Vertical rhythm inside a section | Vertical rhythm: opener, heading, intro, blocks, rows |
| 220-231 | 4.5 Breakpoints | Breakpoint table (default, sm, md, lg, xl) and widths to test |
| 232-260 | 5. Layout | Layout: container, grid, radius, margin spine, openers, templates, alignment |
| 233-234 | 5.1 Container | Container width 1200px, gutters per breakpoint, overflow rule |
| 235-236 | 5.2 Grid | 12-column grid from lg; single column below |
| 237-238 | 5.3 Radius, borders, shadows | Radius, border and shadow guidance; current values |
| 239-240 | 5.4 Margin spine | 12-column margin spine: 3-column metadata margin, 8-column content |
| 241-242 | 5.5 Section opener | Section opener format, rules, anchor scroll offset |
| 243-244 | 5.6 Cover band (home only) | Home cover practical band: based in, relocation, languages |
| 245-246 | 5.7 Contents index (home only) | Retired home contents index; no page uses it now |
| 247-248 | 5.8 Alignment rules | Alignment habits for text, tables, edges and repeated structures |
| 249-260 | 5.9 Page templates | Page template table: home, inner, index, detail, form, admin, status |
| 261-304 | 6. Motion | Motion policy: timings, Lenis, reduced motion, allowed/never lists, budget, pinning |
| 263-276 | 6.1 Durations and easing | Timing and easing table for interactions, reveals, effects, loops |
| 277-278 | 6.2 Lenis | Lenis smooth-scroll setup, anchors, reduced-motion skip |
| 279-280 | 6.3 Reduced motion | Reduced motion must render final state with no waiting |
| 281-282 | 6.4 What Phases 1 to 8 shipped (historical) | Historical pre-3.2 motion limits (retired) |
| 283-288 | 6.5 Allowed from 3.2 (2026-12-03) | Allowed motion effects, correctness rules, current Reveal/chart implementation |
| 289-299 | 6.6 Never allowed | Rank-3 motion hazards that remain banned |
| 300-301 | 6.7 Motion budget | Performance suggestions, shared motion constants, concurrency ceiling |
| 302-304 | 6.8 Pinned exception | Sticky and section-scoped pinning conditions |
| 305-327 | 7. Patterns for inner pages | Inner-page patterns: page header, timeline, key-value rows, tags, lists, pull statement, callout, filter dock, empty states, skills inventory |
| 328-339 | 8. Buttons and links | Buttons and links: hierarchy, specification, link styles, link text, hero action group |
| 340-355 | 9. Navigation pieces | Navigation: nav links/items, theme toggle, mobile menu, skip link, breadcrumbs, pagination |
| 356-365 | 10. Icons and imagery | Icons and imagery: icons, images, optional portrait, favicon and social image |
| 366-388 | 11. Accessibility | Accessibility (WCAG 2.2 AA): structure, keyboard, focus, targets, contrast, motion, forms, text alternatives, metadata, testing |
| 389-396 | 12. Header and footer | Header and footer: header composition/density ladder, footer links, shell behaviour |
| 397-409 | 13. Data presentation | Data presentation: tables, charts, data stories, code blocks, metrics |
| 410-424 | 14. Forms | Forms: fields, states, validation, contact form specifics, privacy, contact layout |
| 425-440 | 15. Projects and case studies | Projects: index, detail structure, honest framing, analysis case studies, media, FileFlow and n8n explanation pages |
| 441-452 | 16. Blog and long-form text | Blog: article layout, elements, MDX components, metadata, reading aids |
| 453-473 | 17. Admin area (Phase 7) | Admin area: Auth.js protection, separate shell, tabs, permissions, validation, tokens |
| 455-456 | 17.1 Status editor | Status editor: line, tone, visibility, live cover preview, save/reset |
| 457-458 | 17.2 Projects workspace | Projects workspace: KPI tiles, filters, search, sort, card/list, publish, order, delete |
| 459-460 | 17.3 Sign-in | Sign-in: split card, GitHub-only access, access-denied alert, noindex |
| 461-462 | 17.4 Project editor | Project editor: identity, narrative, links, publishing, live card preview, validation |
| 463-464 | 17.5 Posts workspace | Posts workspace: KPIs, filters, templates, publish/delete, links to editor/preview |
| 465-466 | 17.6 Blog analytics panel | Blog analytics: views by post/per day, recent posts table, PostView counting, prose word count |
| 467-468 | 17.7 Post editor, the MDX studio | MDX post editor: identity, metadata, source, split preview, component insert pills |
| 469-470 | 17.8 Testimonials workspace | Testimonials workspace: KPIs, consent rule, filters, empty state, CRUD |
| 471-473 | 17.9 Messages workspace | Messages workspace: KPIs, inbox, CSV export, Resend quick reply, synthetic sample state |
| 474-485 | 18. Status pages and states | Status pages and states: 404, error, loading, empty, offline/slow |
| 486-503 | 19. SEO, metadata and performance | SEO, metadata and performance: metadata, targets, rules |
| 487-488 | 19.1 Metadata | Metadata: titles, descriptions, canonicals, OG/Twitter, sitemap, robots, JSON-LD, safe links |
| 489-500 | 19.2 Performance targets | Performance targets table: Lighthouse, LCP, CLS, INP; Lighthouse not yet run |
| 501-503 | 19.3 Performance rules | Performance rules: fonts, images, motion islands, analytics, no GSAP, no Cache Components |
| 504-516 | 20. Content voice and copy rules | Content voice and copy rules: first person, honesty, banned words, TODOs |
| 506-516 | 20.1 Words to prefer | Prefer/over word table |
| 517-538 | 21. Open decisions and code differences log | Open decisions and code-vs-doc differences log (resolved rows deleted) |
| 530-538 | 21.1 Recorded arbitrary values | Recorded arbitrary type, tracking, measure, layout and effect values |
| 539-551 | 22. Verification checklist | Verification checklist for every phase or substantial UI change |
| 552-564 | 23. Prompt snippets for the agent | Reusable prompt snippets/brief shapes for common task types |
| 565-587 | 24. History (dated decisions; not current constraints) | Dated decision history 1.0-4.0; version IDs referenced by old 3.2/3.3/3.4 notes |
| 588-723 | 25. Home page, the working paper board | Home page working paper board: current build, layout, cards, copy, motion |
| 592-595 | 25.1 The card board | The card board: hairline bento cards plus one filled primary card |
| 596-599 | 25.2 Card primitive | Card primitive `BentoCard`/`CardLabel`: surface, padding, nesting, link rules |
| 600-603 | 25.3 Board grid | Board grid: responsive column spans, gaps, section rhythm |
| 604-617 | 25.4 Identity copy | Identity copy: hero header, h1, role line, statement, summary, roles, actions, lanyard, card faces |
| 618-621 | 25.5 Current post | Current post card under the lanyard: role, dates, action link |
| 622-637 | 25.6 At a glance, the ink ledger | At a glance ink ledger: four facts, surfaces, diagrams, motion, accessibility |
| 638-651 | 25.7 Project cards | Project cards: meta band, title, figure plates, FileFlow/n8n diagrams, footer |
| 652-655 | 25.8 GitHub row | GitHub row: practice-projects link, handle, external-link handling |
| 656-666 | 25.9 Toolkit section ("The analyst stack") | Toolkit section 'The analyst stack': core tool cards, drawings, workflow rail, inventory |
| 667-672 | 25.10 Record section | Record section: experience and education summary cards |
| 673-676 | 25.11 Contact card | Contact card: filled ink band shared with About as ClosingCta |
| 677-680 | 25.12 Motion | Home motion: reveals, hover timings, islands, cleanup, reduced motion |
| 681-704 | 25.13 Type steps used on `/` | Type steps used on home: element, desktop, mobile, family table |
| 705-714 | 25.14 Content rules for the home page | Home content rules: charts, project counts, honesty, actions, blog, contact |
| 715-723 | 25.15 Components and content sources | Home components and content sources; retired Home 2.0 components |

## PROFILE.md — facts and copy source
`PROFILE.md` · **80 lines** · 4,537 bytes — The only source of facts for site copy; never invent anything beyond this file. Every heading is listed.

| Lines | Section | What it covers |
|---|---|---|
| 1-80 | PROFILE: Koushik C | Title and source-of-truth rule: facts only, never invent, placeholders for gaps |
| 7-17 | Identity | Name, title, current role, location, relocation cities, target roles, links, contact privacy |
| 18-25 | Summary | Professional summary: current role, MBA, skills, stakeholder communication, relocation |
| 26-34 | Skills | Skills: databases, programming, spreadsheets, analytics/automation, tools, soft skills, languages |
| 35-51 | Experience | Experience section heading; two roles below |
| 36-43 | Junior Analyst, ObjectWays, Karur (Aug 2026 - Present), on-site | ObjectWays Junior Analyst: annotation, quality checks, targets and deadlines |
| 44-51 | Business Associate, Altruist Technologies Pvt. Ltd. (Aug 2025 - Jan 2026) | Altruist Business Associate (Airtel Black): call volume, service lines, communication |
| 52-64 | Projects | Projects: FileFlow, n8n AI Career Platform v2, additional Python practice projects |
| 65-69 | Education | Education: MBA (Business Analytics) and BBA, institutions, years, scores |
| 70-73 | Certifications | Certification: HDCA with Advanced Excel, SQL, MS Office |
| 74-80 | Content rules for the site | Site copy rules: first person, analyst identity, project-page order, no phone |

## README.md — repository overview
`README.md` · **52 lines** · 2,243 bytes — Short human-facing overview: stack, local setup, checks, design notes and contact links. Every heading is listed.

| Lines | Section | What it covers |
|---|---|---|
| 1-52 | Koushik C — Portfolio | Title and project overview; testimonials noindex; deployment not verified |
| 11-18 | Stack | Stack summary with versions: Next.js, Prisma, Auth.js, MDX, services, tooling |
| 19-29 | Run locally | Local setup: install, env vars, migrations/seed warning, dev server |
| 30-43 | Checks | Pre-commit checks (tsc, lint, test, build) and manual Playwright QA note |
| 44-49 | Design | DESIGN.md scope, WCAG 2.2 AA target, pending manual audit and Lighthouse |
| 50-52 | Contact | GitHub and LinkedIn links only |

## docs/STATUS.md — current state and blockers
`docs/STATUS.md` · **75 lines** · 5,156 bytes — Verified build state, local verification results, launch blockers and the deploy rule. Every heading is listed.

| Lines | Section | What it covers |
|---|---|---|
| 1-75 | Status | Title and last-updated date (2026-12-26, after production-readiness Phases 4-8) |
| 5-30 | Built | Built: stack, pages, data/Prisma, auth/admin, contact, SEO, cleanup, hardening, performance |
| 31-40 | Deferred / blocked | Deferred/blocked: skill dedup blocked, projects.ts removal refactor deferred, perf follow-ups |
| 41-62 | Verification (local, 2026-12-26) | Local verification results 2026-12-26 and what remains unverified |
| 63-72 | Launch blockers | Launch blockers: no posts/testimonials, no hosted resume, email env, unbuilt extras |
| 73-75 | Rule | Rule: do not deploy until nav targets exist and launch checklist passes |

## Other active docs

| Doc | Lines | Purpose |
|---|---|---|
| `docs/UI-REFERENCES.md` | 286 | UI/UX reference index: workflow, skills, reference sites, pattern map; verification gates at line 212 and shadcn audit at line 237 |
| `docs/LAUNCH.md` | 159 | Launch runbook: privacy checklist, env vars, Vercel/domain, OAuth, Neon, Resend, resume hosting, deploy, Lighthouse, blockers, rollback |
| `docs/STITCH-WORKFLOW.md` | 176 | Mandatory Stitch reference procedure: plan, generate, attach, retrieve, implement, verify, log |
| `docs/MCP-STITCH.md` | 181 | Audited Google Stitch MCP setup: corrected config, auth/quota notes, secret setup, verification, troubleshooting |
| `docs/STITCH-RUNS.md` | 3048 | Stitch generation log: verbatim prompts, screen resources, attach/verify results; earlier review paths are historical |
| `docs/snippets/README.md` | 209 | Snippet shelf rules, categories, naming, rejected patterns and index; optional reference, not a component library |
| `scripts/qa/README.md` | 96 | Manual Playwright QA scripts: commands, screenshot output rules, public checks, admin-only warnings |
| `scripts/lanyard-faces/README.md` | 45 | How lanyard card-face PNGs are rendered from HTML, portrait rules, face constraints |

## Cross-file notes (2026-12-26)

- **Paths.** All doc paths named in the five files exist. `docs/stitch-review/` is intentionally absent (STATUS line 58; removed per the STITCH-RUNS note) and `public/Koushik_C_Resume.pdf` is intentionally untracked (STATUS line 68).
- **Historical references only.** `src/lib/identity.ts` is mentioned only as replaced by `src/lib/home.ts` (DESIGN.md 24, line 574). Deleted planning docs (`docs/TODO.md`, `docs/superpowers/plans/...`) exist only in git history, and STATUS.md no longer cites their item IDs.
- **Consistent claims.** Prisma 7.10.1 exact pin, Next.js 16.4.6, Auth.js v5 beta, GSAP removal, Cache Components off and `/testimonials` unlinked + `noindex` agree across the five files and `package.json`.
- **Fixed after the first snapshot.** DESIGN.md 25.6–25.10 PROFILE line refs now match PROFILE.md, and STATUS.md's old "TODO 10.14" / "Batch 6" labels are now self-explanatory. Only STATUS.md's byte size changed (5,151 → 5,156); no heading lines moved.

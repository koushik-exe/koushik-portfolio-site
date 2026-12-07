# UI REFERENCE INDEX

Reference for UI and UX work on this project. The agent decides what a change needs: read the
sections that help, load a skill when it judges the prompt needs it, and consult a reference site
only when a pattern needs research. There is no mandatory full sweep and no required skill list.

Authority order (from `DESIGN.md` section 0.4):

1. Privacy (`DESIGN.md` 1.3.1, rank 1): above every other rule and every design choice
2. Honesty (`DESIGN.md` 1.3.1, rank 2) and the facts in `PROFILE.md`
3. Accessibility and motion safety (`DESIGN.md` 1.3.1, rank 3, technical gates)
4. `AGENTS.md` workflow, stack and package rules
5. The design skills and reference sites listed here
6. Library defaults (shadcn, Tailwind, third-party component sites)
7. `DESIGN.md` as a record of the current build

`DESIGN.md` rank 4 allows any UI/UX choice. A skill or site may suggest any colour, gradient, glass,
neon, 3D, shadow, type, layout, motion or interaction idea. Only ranks 1-3 can reject a suggestion;
say which rank and offer an alternative. Rank 4 never rejects anything.

Web research is pre-approved: open the live docs and reference sites without asking. Research never
authorizes installing a package or pasting code unmodified.

---

## 1. When this file applies

Trigger this pass for anything that changes what a visitor sees or how they interact:

- A new or changed section, page, card, row, table, chart, form, button, link, nav item
- Colour, type, spacing, radius, border, shadow, icon, image, illustration changes
- Motion, hover, focus, loading, empty, and error states
- Copy length or layout changes that affect wrapping, hierarchy or density
- "Make it look cleaner / more modern / more premium / less generic"
- Responsive fixes, dark-mode fixes, accessibility fixes

It applies to a one-line padding change as much as a full redesign. Scale the depth to the change:
read the sections that apply and skip the rest.

---

## 2. Workflow for a UI/UX request

Scale the workflow to the change. Read the docs that govern it, load the skills that match it, and
research only what is unresolved.

1. **Plan before writing.** The agent decides what the change needs. Read the docs, load the
   skills, check the sites and open the snippets it judges useful; skip the rest. Facts still come
   only from `PROFILE.md`, and the ranked rules in `DESIGN.md` 1.3.1 still apply.
2. **Load skills when the agent judges they help.** Any skill whose trigger matches the work is a
   candidate; there is no required set and no full-set load. If a listed skill is not installed,
   apply its intent manually or use the closest available skill instead of pretending.
3. **Research when the agent judges it useful.** Use the reference sites in section 5 and the
   official docs in section 8 when an API, pattern or visual direction actually needs checking.
   There is no mandatory 13-site sweep.
4. **Read snippets when useful.** `docs/snippets/` is curated reference input, not required
   reading. Use the files that match the pattern.
5. **Translate into this project's stack.** Rebuild anything borrowed with shadcn primitives,
   `lucide-react` (or another icon set) and, where sensible, theme tokens.
6. **Audit the shadcn/ui setup** with section 8 when the change touches shadcn components or theme
   variables. Fix drift or state it explicitly.
7. **Verify** with section 7 before reporting substantial changes. Describe the result in words at
   375px and 1280px, since the developer cannot see screenshots.

**Compaction rule.** After any context compaction or resumed session, reload only the docs and
skills that the current task needs. Loss of context is not permission to skip them.

If a request conflicts with rank 1 or 2 in `DESIGN.md` 1.3.1, name the rank, offer an alternative,
and ask before building it. If it conflicts with a rank-3 gate, name the gate and offer the
compliant version. Rank 4 is never a conflict.

---

## 3. Design and UI skills (installed)

The agent loads a skill when it judges the prompt needs it, then uses it. The "Use it when" column
is a guide, not a duty: unrelated skills stay unloaded, and no skill has to be loaded just because
it appears here. Do not paraphrase a skill from memory.

Available project skills:

| Group | Skills |
|---|---|
| Design and UI | `ui-ux-pro-max`, `ui-styling`, `design-system`, `web-design-guidelines`, `frontend-design`, `design-taste-frontend`, `ui-taste` |
| Performance and Next.js | `vercel-react-best-practices`, `vercel-composition-patterns`, `next-bundle-optimizer` |
| Other | `find-skills`, `grill-me`, `supabase-postgres-best-practices`, `agent-browser`, `caveman`, `design-mobile-apps`, `ios-design`, `figma` |

`design-system` and `grill-me` are not installed here; apply their intent manually (3.1). `caveman`
loads but its voice stays off unless the developer asks for caveman mode. `opencode` and `report`
are not part of this project set. `extract-design-system` and the `prisma-*` skills are installed but
outside the project set; use them only for their specific need.

| Skill | Role on this project | Use it when |
|---|---|---|
| `ui-ux-pro-max` | Main design authority: style, palette reasoning, type pairing, UX rules, charts, stack guidance | Any visual or layout decision; settling a new pattern |
| `ui-styling` | Tailwind + shadcn + design-system mechanics, theming, dark mode, accessible components | Implementing any component, theme token or form control |
| `design-taste-frontend` | Anti-slop taste check: copy voice, one system, real content, no templated feel, browser finish gate | Building or polishing a page, or when a page "looks AI-made" |
| `ui-taste` | UI/UX quality playbooks and real-product references; final visual review | Redesign, critique, final pass before sign-off |
| `frontend-design` | Distinctive visual direction, typography, avoiding default-looking UI | Choosing a new section's visual direction inside the existing system |
| `web-design-guidelines` | Checklist review against web interface guidelines | Review of any UI work, before calling it done |
| `extract-design-system` | Pull primitives from a public site into token files | Only when a reference site's *system* is worth studying. It never overrides `DESIGN.md` |
| `design-mobile-apps` | Mobile screen design and handoff | Mobile-specific layout questions on small widths |
| `ios-design` | Apple HIG review | Only if a native/iOS surface is ever added; not for this web portfolio |
| `figma` | Figma assets and design-to-motion | Only when a Figma file is supplied |

Support skills:

| Skill | Use it when |
|---|---|
| `vercel-react-best-practices` | Any React or Next.js code change in a UI component |
| `vercel-composition-patterns` | Component API design, prop sprawl, compound components |
| `next-bundle-optimizer` | Adding a library, animation runtime or heavy client component |
| `supabase-postgres-best-practices` | Any schema, query, RLS or migration work behind the UI |
| `agent-browser` | Taking screenshots, clicking through, and visually checking the running site |
| `find-skills` | A needed capability has no installed skill |
| `caveman` | Only when the developer explicitly asks for terse mode |
| `opencode` | Questions about OpenCode itself, not about this site |
| `report` | Filing an OpenCode/Next.js bug, not for UI work |

### 3.1 Skills on the developer's list that are not installed here

`design-system` and `grill-me` are not available in this workspace. Do not pretend to load
them.

- `design-system` -> use `extract-design-system` plus `DESIGN.md`. `DESIGN.md` is already the
  design system of record; do not regenerate it from a website.
- `grill-me` -> apply its intent manually: interrogate the request before building. Ask what
  problem the change solves, which fact or task it serves, and what would make it wrong.

If any other skill on the list is missing from the session's skill list, say so in one line
and use the closest available skill instead of skipping the step.

---

## 4. What "consult the reference sites" means here

These sites are a **vocabulary source**, not a style source.

Allowed:

- Study how a pattern is structured: a filtered list, a stat strip, a form's error summary, an
  empty state, a table's density, a mobile nav's tap targets.
- Borrow interaction and structure ideas: grouping, ordering, progressive disclosure.
- Borrow accessible implementation details: focus handling, `aria` usage, keyboard support.
- Borrow any visual idea: colour, gradients, glows, glass, 3D, tilt, parallax, shadows, decorative
  type, motion. `DESIGN.md` rank 4 permits all of it.

Not allowed:

- Installing a component library, animation package or icon set without asking. The stack in
  `AGENTS.md` is the default; a new dependency needs a short check on bundle cost.
- Pasting unmodified third-party JSX. Rebuild it with this project's stack so it stays maintainable.
- Using a site's demo data, lorem ipsum or invented metrics. Copy comes only from `PROFILE.md`.

---

## 5. Reference sites

Use these sites when a pattern needs research. There is no mandatory sweep of 5.1 and 5.2, and no
requirement to visit unrelated rows. All are reference only.

### 5.1 Component foundations (closest to this stack)

| Site | URL | Pull from it |
|---|---|---|
| shadcn/ui | https://ui.shadcn.com | The base for every control. Check the existing component first; extend it rather than adding a new one |
| 21st.dev | https://21st.dev | React/Tailwind component and theme patterns, registry conventions |
| Untitled UI | https://www.untitledui.com/react | Form controls, radio/checkbox groups, settings rows, table toolbars |
| HyperUI | https://www.hyperui.dev | Plain Tailwind marketing and layout blocks, e-commerce and list patterns |
| Flowbite | https://flowbite.com | Tailwind blocks, nav and form patterns; its colour and shadow defaults are a starting point |
| Roots/Open source UI | https://www.opensource-ui.com | Free copy-paste React/Next.js components |
| Kokonut UI | https://kokonutui.com | Component composition and motion restraint |
| Eldora UI | https://www.eldoraui.site | Free React component patterns |
| Uiverse | https://uiverse.io | Small CSS details (toggle, switch, loader) to rebuild with tokens |
| CodePen | https://codepen.io | Interaction demos and micro-detail studies only |

### 5.2 Effect and motion libraries

| Site | URL | Pull from it |
|---|---|---|
| Magic UI | https://magicui.design | Text, border and background effects; any style is allowed now |
| Aceternity UI | https://ui.aceternity.com | Motion and layout ideas, including gradients, glow and 3D scenes |
| FreeFrontend | https://freefrontend.com | HTML/CSS/JS snippet ideas; almost always needs rebuilding |

Rule for this group: any effect is allowed. It must still pass `DESIGN.md` section 6 (no scroll
hijacking, section-scoped pinning with fallbacks, reduced-motion collapse, content readable before
script runs, cleanup on unmount). Six simultaneous animations is a comfortable ceiling; more is
fine if the page still feels fast.

---

## 6. Mapping: request -> skills and sources

| Request | Skills | Reference sites | Hard constraint |
|---|---|---|---|
| "Make the hero / home feel better" | ui-ux-pro-max, design-taste-frontend, ui-taste | 21st.dev, HyperUI | `DESIGN.md` section 25 describes the current board; any style is allowed |
| "New card or row layout" | ui-ux-pro-max, ui-styling | shadcn/ui, Kokonut UI | Section 5.3; any surface, shadow or radius |
| "New button or link style" | ui-styling, web-design-guidelines | shadcn/ui, Untitled UI | Section 8; 44px targets, visible focus |
| "Nav, header, mobile menu" | ui-ux-pro-max, ui-styling | shadcn/ui, Flowbite | Sections 9 and 12 |
| "Form or inputs" | ui-styling, web-design-guidelines | Untitled UI, shadcn/ui | Section 14; labels, Zod, error text |
| "Table, chart or dashboard" | ui-ux-pro-max | shadcn/ui charts docs, Flowbite tables | Section 13; no fake data presented as real |
| "Filter, tabs or segmented control" | ui-styling | Untitled UI, shadcn/ui | Section 7.8; any animation that does not shift layout |
| "Empty state, loading, 404" | design-taste-frontend | Flowbite, HyperUI | Section 7.9; honest copy |
| "Add an animation" | ui-ux-pro-max, next-bundle-optimizer | Magic UI (adapt and rebuild) | Section 6; reduced motion required, cleanup on unmount |
| "It looks generic / AI-made" | design-taste-frontend, ui-taste, frontend-design | 21st.dev, Untitled UI | Any style; make it deliberate |
| "Accessibility issue" | web-design-guidelines, ui-styling | Untitled UI a11y notes | Section 11, WCAG 2.2 AA |
| "Mobile layout is wrong" | design-mobile-apps, ui-ux-pro-max | shadcn/ui, Flowbite | Sections 4.5 and 11.4; 375px first |
| "Dark mode looks wrong" | ui-styling | shadcn/ui theming | Sections 2.2 and 2.4 |

---

## 7. Verification gates for a UI change

Run the gates that apply before reporting done, and state the outcome in plain words:

1. **Tokens where sensible.** Prefer theme tokens and shared values for anything reused. A
   one-off hex, spacing, radius or type size is allowed when the design calls for it.
2. **Both themes.** Light and dark checked, using the measured contrast table in `DESIGN.md`
   section 2.4.
3. **Widths.** 375px, 768px, 1280px, plus a 320px overflow check.
4. **Keyboard and focus.** Tab through the change; visible focus; no focus traps outside dialogs.
5. **Reduced motion.** The change is complete and correct with `prefers-reduced-motion:
   reduce` on.
6. **No surprise dependencies.** Nothing installed from a reference site without asking.
7. **Copy from `PROFILE.md`.** No invented facts, metrics, testimonials or logos.
8. **Lint and types.** `npx tsc --noEmit` and `npm run lint` pass; `npm run build` for a
   phase-sized change.
9. **Compliance review.** Load and apply `web-design-guidelines` when the change warrants a
   checklist pass, and list any rejected suggestions.
10. **Describe it.** Two short paragraphs: what it looks like at 375px and at 1280px.
11. **shadcn/ui setup.** When components or theme variables changed, the section 8 audit passes:
    `components.json`, `cn()`, `globals.css` theme variables and component dependencies still match
    the current official docs.

---

## 8. shadcn/ui setup audit (when shadcn or theme variables change)

Run this when the change touches shadcn components, theme variables, or a component dependency.
shadcn/ui changes its CLI, registry and component output between releases, so re-check the setup
against the live docs instead of memory.

Sources (open the live pages, do not rely on recall):

- Existing-project install (Next.js): https://ui.shadcn.com/docs/installation/next
- Manual install reference: https://ui.shadcn.com/docs/installation/manual
- Component pages: https://ui.shadcn.com/docs/components
- CLI: https://ui.shadcn.com/docs/cli
- Theming and CSS variables: https://ui.shadcn.com/docs/theming

Checklist:

1. **`components.json` matches the project.** Style `radix-nova`, `rsc: true`, `tsx: true`,
   `tailwind.css` = `src/app/globals.css`, `cssVariables: true`, `iconLibrary: lucide`, empty prefix,
   and aliases `@/components`, `@/components/ui`, `@/lib`, `@/lib/utils`, `@/hooks`. Do not rewrite the
   file to an older shape; accept the current preset fields (`registries`, `menuColor`, `menuAccent`).
2. **`cn()` is intact.** `src/lib/utils.ts` exports `cn()` built from `clsx` + `tailwind-merge`; new
   components import it and never open-code class merging.
3. **Theme lives in `globals.css`.** The shadcn layer setup is still present (`@import "tailwindcss"`,
   `@theme inline`, `:root`, `.dark`). Reused variables belong there as tokens; a one-off colour in a
   component is allowed when the design calls for it (section 7, gate 1).
4. **Dependencies are real.** Every package a component needs (`radix-ui` primitives,
   `class-variance-authority`, `lucide-react`, etc.) is installed and listed in `package.json`. Install
   nothing the CLI did not request, and ask before adding anything outside the agreed stack.
5. **Correct add path.** Use `npx shadcn@latest add <component>` (or the registry URL) instead of
   hand-copying JSX. If a file in `src/components/ui` already exists, review the diff before keeping the
   CLI output rather than overwriting local changes blindly.
6. **Client boundary.** Components that use hooks or events keep their `"use client"`; pages stay Server
   Components unless the spec says otherwise. Do not mark a page client just to host a component that
   already declares its own boundary.
7. **RSC-safe usage.** No browser globals at module scope, no event handlers passed from a Server
   Component into a client component, and `asChild` / `Slot` props stay valid.
8. **Accessibility preserved.** Radix labels, focus ring, `aria-*` and keyboard behaviour survive any
   wrapper or restyle. If a custom variant drops one, restore it before reporting.
9. **Docs drift.** If the official docs changed a setup step (CSS import, provider, Tailwind version,
   alias layout, preset fields), say so in one line and either apply the migration or ask first. If the
   pages cannot be fetched, state that and audit against this checklist.

---

## 9. One-line reminder

> Read `DESIGN.md` before visual work, load the skill whose trigger matches, check a reference
> site or snippet only when the pattern needs research, then build with this project's tokens,
> shadcn primitives and lucide icons. Audit the shadcn/ui setup when components or theme
> variables change.

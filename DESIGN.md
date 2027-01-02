# Design System: Koushik C Portfolio

Current design system, binding rules and decision record. If this file and the code disagree, the code ships — update this file. Tokens live in `src/app/globals.css`; reuse tokens for repeated things, one-off values are allowed. Sections 1–21 are the current build and rules, 22–23 verification and prompts, 24 history, 25 the current home board. Only the ranked rules in **1.3.1** limit UI/UX.

**Version 4.0** (condensed 2026-12-26 from 3.23). Phase 11 built; production-readiness Phases 4–8 complete. Current verification and launch state live in `docs/STATUS.md`.

**Version-ID note.** References elsewhere (e.g. `AGENTS.md`, `docs/`) to `DESIGN.md` 3.2, 3.3 and 3.4 mean the **version IDs** in 24, not the typography headings below: 3.2 = animation allowed site-wide (now 6.5/6.6), 3.3 = all visual restrictions removed (now 1.3), 3.4 = rule priority (now 1.3.1). Sections 3.2–3.4 below are the typography scale, rules and hierarchy.

## 0. How to use this file
### 0.1 For the developer (Koushik)
Read sections 1 and 2 before judging a design; details are in the sections indexed above. Only 1.3.1 is binding. When a visual change is wanted, ask for it. This file follows the code; update it when a pattern settles and commit it with the implementing code.
### 0.2 For the coding agent
Decide what the task needs; plan first, then read, load or research whatever helps (`AGENTS.md`, `PROFILE.md` for facts, `docs/UI-REFERENCES.md` for the pattern map, a design skill, reference site or snippet). No reading list, skill list or site sweep is mandatory. This file is the current build plus the rules in 1.3.1, not a style ban list; only 1.3.1 can stop a request and rank 4 never does. Record a new repeating pattern in 21.1; one-offs need no entry. The developer cannot see screenshots: after any visual change, describe the result in plain words at 375px and 1280px.
### 0.3 File map

| File | Role |
|---|---|
| `AGENTS.md` | Workflow, stack, package rules, Stitch rules |
| `PROFILE.md` | Facts and copy; the only source for content |
| `DESIGN.md` | This file: design record, binding rules, tokens |
| `docs/STATUS.md` | Verified current state and launch blockers |
| `docs/UI-REFERENCES.md` | Pattern map, skills, gates, shadcn audit |
| `docs/STITCH-WORKFLOW.md`, `docs/STITCH-RUNS.md` | Reference-only Stitch process and run log |
| `docs/snippets/` | Stored reference snippets (Grainient, MarkerText, charts, text effects) |
| `src/app/globals.css` | Raw colour primitives and semantic tokens |
| `src/lib/site.ts`, `src/lib/fonts.ts` | Site identity/navigation; font definitions |
| `src/components/ui/` | shadcn components aligned to these tokens |

### 0.4 Order of authority
1. Privacy in 1.3.1 (rank 1): above every other rule and design choice
2. Honesty in 1.3.1 (rank 2) and the facts in `PROFILE.md`
3. Accessibility and motion safety in 1.3.1 (rank 3, technical gates)
4. Workflow, stack and package rules in `AGENTS.md`
5. Design skills and their suggestions
6. Library defaults (shadcn, Tailwind, third-party sites)
7. The current build in this file (a record, not a constraint)

## 1. Direction
Current build: **quiet editorial, Swiss-minimal** — warm paper, near-black ink, deep navy, one signal blue, hairline rules, generous whitespace, serif/sans/mono type; it reads like a well-made business report. Any other direction is allowed if it serves the content.
### 1.1 Audience
Recruiters and hiring managers for entry-level Data Analyst, Business Analyst and MIS Analyst roles. They skim, often on a bright laptop or a phone between calls; in ten seconds they look for who this is, the role wanted, location and proof of skill. Success is "careful, credible and technically literate", not "a designer".
### 1.2 Personality

| Is | Is not |
|---|---|
| Calm | Loud |
| Precise | Decorative |
| Plain-spoken | Marketing-speak |
| Structured | Cluttered |
| Honest about being entry-level | Overselling |
| Technical in substance | Technical in costume |

### 1.3 Design freedom (3.3, 2026-12-03)
Everything visual is allowed: gradients (including text/border gradients), glassmorphism, neon, glow, coloured shadows/borders, 3D, tilt, parallax, floating objects, giant/outline display type, coloured/full-bleed/dark sections, shadowed grids, emoji, charts and dashboards (even decorative), any number of fonts/weights/accents/radii/rules, any animation (looping, autoplaying, text, scroll-linked), any layout, density or spacing scale. Sections below describe the build **today**; "never" or "do not" means "the current build does not do this", not a ban.
### 1.3.1 Rule priority (3.4, 2026-12-04)
Only the rules below survive, and they are ranked. When two collide, the lower number wins. There is no fifth rule, and no taste rule in this file, a skill or a reference site can outrank rank 4.

1. **Privacy — rank 1, top priority.** Outranks design, performance, convenience and every other instruction.
   - The public repo never contains a phone number, personal email, home address or other private contact detail. Contact email comes from `CONTACT_EMAIL`.
   - No secrets of any kind: no API keys, tokens, passwords or credentials in code, comments, screenshots, mock data or committed files. Environment variables only. Never commit `.env`.
   - No real private data in the UI. Screenshots, dashboards, chat mockups, tables and sample rows must not show real names, emails, phone numbers, addresses, account numbers, customer records or anything identifying a person. Use synthetic, anonymised or visibly fake data and label it as such.
   - If an idea needs private data to look good, replace the data. This rule never weakens.
2. **Honesty — rank 2, maintained.**
   - Facts come from `PROFILE.md`. Never invent metrics, employers, dates, testimonials, clients, credentials or results. A missing fact is a TODO, not a guess.
   - Decorative charts, dashboards and illustrations are labelled as illustration, never passed off as real analysis.
   - Positioning stays honest: entry-level Data Analyst, not a full-stack engineer or senior hire.
3. **Accessibility and motion safety — rank 3, technical gates, not taste.**
   - Visible focus (any visible treatment at 3:1), full keyboard operation, no focus traps outside dialogs, meaningful alt text and WCAG 2.2 AA contrast in both themes.
   - Every animation has a `prefers-reduced-motion: reduce` path that renders the final state immediately.
   - Content is in the HTML and readable before scripts run; text is never hidden until an animation fires.
   - No scroll-jacking, but CSS `sticky` and section-scoped pinning are allowed when native scroll, keyboard and reduced motion still work (6.8).
   - No page transition that blocks navigation, no animation of layout properties that causes layout shift (CLS under 0.1), no animation that delays or intercepts interaction.
   - A custom cursor is allowed on fine-pointer devices as an enhancement; it must not hide the pointer and is off under reduced motion and on touch.
   - Every timeline, observer and timeout is cleaned up on unmount.
   - These gates can veto a technical implementation. They can never veto a colour, font, layout, style or effect choice.
4. **Everything else — rank 4, free.**
   - Any colour, font, gradient, gradient text, glass, neon, glow, 3D, shadow, emoji, icon set, radius, density, layout, grid, chart, image treatment, animation, interaction, page structure or copy length is allowed.
   - Nothing may reject an idea for being "too much", "too decorative", "off-brand", "generic" or "not the current build". The current build is a record, not a constraint.

If a request conflicts with rank 1 or 2, name the rank and ask before building. If it conflicts with rank 3, name the gate and offer the compliant version. Rank 4 never blocks a request.

### 1.4 Design principles
Principles, not rules; break one when the result is better. Content first (the page carries `PROFILE.md` facts). Structure over decoration is one default; decoration is allowed when it earns its place. One spine keeps long pages scannable; multi-column is fine where it helps. Restraint is one option. Readable before beautiful (contrast, size, line length). Honest by default; placeholders are marked. Works without motion; both themes are first-class.
### 1.5 Reference feel (in words)
Like a printed annual report: quiet cover, numbered sections, ruled tables, serif headings, plain sans reading text. Like data-tool documentation: small mono labels, tabular numbers, exact alignment. An agency landing page is equally allowed if it suits the content.

## 2. Color
Guidance only since 3.3 (1.3): any colour is allowed. Tokens in `src/app/globals.css` are primitives (`--paper-*`, `--ink-*`, `--navy-*`, `--blue-*`, `--night-*`, `--slate-*`, `--red-*`, `--teal-*`, `--ochre-*`, `--violet-*`, `--gray-*`) behind semantic tokens consumed via Tailwind (`bg-background`, `text-muted-foreground`, `border-border`, `text-link`, `ring-ring`). Direct colours are allowed.
### 2.1 Light theme (`:root`)
Default theme; `:root` sets `color-scheme: light` and the values in the light column below (shared with 2.2). Sidebar tokens (`--sidebar*`) mirror the palette for shadcn admin surfaces.
### 2.2 Dark theme (`.dark`)
`.dark` sets `color-scheme: dark` and overrides the semantic tokens with the dark column below; layout, spacing and type stay unchanged. Sidebar tokens mirror the dark palette.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--background` | `#F4F0E6` | `#070A12` | page surface |
| `--foreground` | `#17191E` | `#ECEDEF` | primary text |
| `--card` | `#FFFFFF` | `#12161E` | raised surfaces |
| `--card-foreground` | `#17191E` | `#ECEDEF` | text on cards |
| `--popover` | `#FFFFFF` | `#12161E` | menus, sheets |
| `--popover-foreground` | `#17191E` | `#ECEDEF` | text in overlays |
| `--primary` | `#13213C` | `#ECEDEF` | solid buttons, strong surfaces |
| `--primary-hover` | `#1B2E52` | `#D8DBE0` | solid button hover |
| `--primary-foreground` | `#FAFAF7` | `#0D1016` | text on primary |
| `--secondary` | `#EDECE6` | `#1A1F29` | secondary buttons, quiet fills |
| `--secondary-foreground` | `#17191E` | `#ECEDEF` | text on secondary |
| `--muted` | `#F0EFE9` | `#171C25` | hover fills, quiet blocks |
| `--muted-foreground` | `#565A63` | `#A3A9B5` | secondary text |
| `--accent` | `#E7EBF3` | `#1B2230` | selected/hover accent fill |
| `--accent-foreground` | `#13213C` | `#ECEDEF` | text on accent |
| `--destructive` | `#B42318` | `#F97066` | errors only |
| `--border` | `#E2E0D8` | `#242A35` | hairlines (decorative) |
| `--diagram` | `#E2E0D8` | `#5F6B7C` | diagram nodes and connectors |
| `--input` | `#817B6F` | `#5F6B7C` | input boundaries |
| `--ring` | `#1D4ED8` | `#9DBBFF` | focus ring |
| `--link` | `#1D4ED8` | `#9DBBFF` | inline links, accents |
| `--link-hover` | `#163FA8` | `#C2D4FF` | link hover |
| `--overlay` | `rgb(13 16 22 / 0.35)` | `rgb(0 0 0 / 0.6)` | sheet/dialog scrim |
| `--chart-1` | `#13213C` | `#9DBBFF` | data series 1 |
| `--chart-2` | `#1D4ED8` | `#5EEAD4` | data series 2 |
| `--chart-3` | `#0E7490` | `#F5C97B` | data series 3 |
| `--chart-4` | `#A16207` | `#A78BFA` | data series 4 |
| `--chart-5` | `#6B7280` | `#94A3B8` | data series 5 |

`--radius: 0.375rem` (6px). Other tokens: `--highlight` is ochre-300 in both themes; `--record-1..4` are OKLCH channels with fixed hue across themes — light `oklch(0.5 0.1 258)`, `oklch(0.62 0.125 80)`, `oklch(0.5 0.085 200)`, `oklch(0.44 0.016 72)`; dark `oklch(0.8 0.1 258)`, `oklch(0.82 0.11 78)`, `oklch(0.8 0.1 200)`, `oklch(0.76 0.018 72)` (blue, brass, teal, graphite). `--heat-0..2` are About's decorative cover-cadence mix from `--record-*` and `--card` (illustration only, never data). `--surface-*` holds the static gradient fallback under Grainient. Old `--glance-*`, `surface-drift`/`surface-sheen` and unused tokens were removed (3.5, Phase 3 cleanup).
### 2.3 Status tokens
`--success` `#0C6B80` light / `#5EEAD4` dark (confirmation text/icons); `--warning` `#8F5505` light / `#F5C97B` dark (caution text/icons); also exposed as `--color-success` / `--color-warning`. Dark reuses teal-300/ochre-300; light uses deeper teal-800/ochre-800 so status text clears 4.5:1 on the Grainient surface. Success is teal on purpose; chart series keep the original 700 values.
### 2.4 Contrast measurements
WCAG relative-luminance ratios. Targets: body 4.5:1, large text 3:1, interface boundaries 3:1.

| Pair | Light | Dark | Target | Result |
|---|---|---|---|---|
| foreground on background | 15.45 | 16.89 | 4.5 | pass |
| muted-foreground on background | 6.07 | 8.39 | 4.5 | pass |
| muted-foreground on card | 6.91 | 7.68 | 4.5 | pass |
| link on background | 5.89 | 10.35 | 4.5 | pass |
| link-hover on background | 7.99 | 13.34 | 4.5 | pass |
| primary-foreground on primary | 15.32 | 16.26 | 4.5 | pass |
| primary-foreground on primary-hover | 12.88 | 13.72 | 4.5 | pass |
| foreground on secondary | 14.86 | not measured | 4.5 | pass in light |
| accent-foreground on accent | 13.41 | not measured | 4.5 | pass in light |
| destructive on background | 5.78 | 7.10 | 4.5 | pass |
| input border on background | 3.69 | 3.66 | 3.0 | pass |
| ring on background | 5.89 | 10.35 | 3.0 | pass |
| success on background | 5.38 | 13.38 | 4.5 | pass |
| warning on background | 5.32 | 12.74 | 4.5 | pass |
| chart-4 on background | 4.33 | 7.27 | 3.0 | pass |
| chart-4 on card | 4.92 | 6.66 | 3.0 | pass |
| foreground on highlight band (42% ochre-300, worst stop) | 12.64 | 4.60 | 4.5 | pass (large text; 3.0 min) |
| border on background | 1.16 | 1.37 | decorative | never essential boundaries |

3.5 re-measured every row on the current page; light `--success`, `--warning` and `--input` were deepened for Grainient's worst stop (2.9). Muted text on paper is 6.07:1, not the earlier 6.2:1. Re-measure after any hex change; trust only ratios in this table. `--border` is decorative only and must never be the sole marker of an input, button or focusable area; inputs use `--input`.
### 2.5 Color rules
Guidance since 3.3: prefer semantic tokens so both themes work; a direct hex is allowed when deliberate (check both themes). Any colour may fill any role. Never carry meaning by colour alone — pair with text, icon or pattern. Check both themes before a section ships. `--destructive` may be used wherever red is wanted; chart colours may use any palette or order; add a token for a new colour that will repeat.
### 2.6 Surfaces and elevation
Levels: Page (`--background`), Raised (`--card`, `--muted` for quiet fills, `--accent` for selected), Overlay (`--popover` on `--overlay` scrim). The build mostly sits on the page and uses rules and space; raised surfaces, fills, shadows and overlays are all allowed where they help.
### 2.7 Theme behavior
Default is system, overridable by the toggle; choice persists via `next-themes`. No wrong-theme flash: the provider sets the class before paint. Both themes share layout, spacing and type; only tokens change; `color-scheme` is set for native controls, scrollbars and fields. `theme-color` is tokenised: the `viewport` export renders media-scoped light/dark values from `src/lib/brand-colors.ts` (the one documented mirror of CSS tokens, needed by Satori and the no-JS meta tag; keep in sync with `:root`); `ThemeColorSync` reads the resolved `--background` after mount and on every theme change.
### 2.8 Color rationale (evidence and limits)
Palette: bright low-saturation paper, near-black ink, deep navy and one saturated blue in small areas, following findings that brightness/saturation affect emotion more than hue, dark-on-light reads better, blue sites rate most trustworthy on commercial sites, and visual appeal is judged within ~50ms. Limits: trust studies tested commercial sites, effects are modest and culture-dependent; content and case studies matter more; never claim a colour "makes" trust. Rules: accent blue is the build's link/focus/emphasis colour (any colour allowed now); navy is the build's button/brand surface (full-bleed backgrounds allowed); any background or brand colour is allowed; avoid red-vs-green alone (pair with icon/text); check chart colours under protan/deutan/tritan — known issue: dark `--chart-1` vs `--chart-4` is too close (ΔE 0.5 protan, 5.3 deutan; Machado 2009 matrices severity 1.0, linear RGB, ΔE76), replace `--chart-4` before charts ship; closest light pair is chart-3 vs chart-5 at 11.1 protan. Re-measure after every colour change (2.4). Sources: Valdez & Mehrabian 1994; Elliot 2015; Lindgaard et al. 2006; Fogg et al. 2002; Cyr, Head & Larios 2010; NN/g polarity review; Birch 2012.
### 2.9 Page surface (Grainient, 2026-12-05)
Page background is a full-viewport WebGL2 surface from React Bits' `Grainient` (`src/components/background/grainient.tsx`, adapted; original in `docs/snippets/backgrounds/grainient.md`), replacing CSS drifting highlights; the CSS gradient stack in `globals.css` remains the no-JS, no-WebGL2 and pre-hydration fallback. Mounted once in `src/app/(public)/layout.tsx` via `SiteBackground`, inside `ThemeProvider`; fixed, `pointer-events-none`, `aria-hidden`, `z-index: -10`, with body `isolation: isolate` so it paints above the body gradient and below sections, header backdrop and focus rings (cannot intercept clicks/selection). Draws a static final frame under `prefers-reduced-motion: reduce` or on a software WebGL rasterizer (SwiftShader, llvmpipe, Microsoft Basic Render Driver), watches the query live, pauses on tab hide, stops on WebGL context loss, and removes every listener/observer/program on unmount. 30fps cap, DPR capped at 1 in the renderer (presets keep 1.25; a soft drift needs no HiDPI fill); grain updates ~24fps. Sleeps while the page scrolls (shared `src/lib/scroll-activity.ts` signal, ~140ms idle debounce) and resumes after the last scroll; caches its bounds on resize instead of measuring on every pointer move. Palette values live in `src/lib/background-presets.ts`; `background-presets.test.ts` checks hex values, component clamps, WCAG AA for body, muted, link, destructive and status text on every stop after shader contrast/saturation, plus 3:1 for input border. Mirrored ramp: cool bands both sides, warm ivory centre, visible drift across the whole width.

Light preset **"Paper daylight"**, six stops at 112deg: `#F4F0E6` (page/`--background`), `#E3EAF5` (cool blue), `#FBF8F1` (warm ivory centre), `#F1F3F8` (neutral daylight), `#E3EAF5`, `#F4F0E6` (mirrored return). Dark **"Night ink"**: `#070A12` (page), `#0A1424` (blue ink), `#0E2230` (teal counter-light), `#16233C` (navy fold, brightest, centre), `#0E2230`, `#070A12`. Shipped parameters (light / dark): linear / linear; angle 112 / 112; bands 1 / 1; flow 0.7 / 0.75; scale 1.55 / 1.35; speed 1 / 1.1; softness 0.95 / 1; silk 0.2 / 0.32; grain amount 0.035 / 0.06; grain size 1.1 / 1.35; grain animated yes / yes; contrast 0.95 / 1.1; saturation 0.8 / 1.15; variation 3 / 7; interactive desktop only / desktop only; stir 0.5 / 0.5; click swirl off / off; intro yes / yes; lightMode no / no. At speed 1 (previously 0.32) a clean sample shifts ~7/255 per channel over three seconds across half the viewport (dark similar at 1.1): alive, not a lava lamp. Reduced motion freezes the final frame.

Worst-stop contrast after shader contrast/saturation (measured 2026-12-05): light rendered `#DEE4EC` (from `#E3EAF5`): foreground 13.74:1, muted 5.40:1; dark rendered `#0D1B38` (from `#16233C`): foreground 14.52:1, muted 7.21:1. Link/destructive/success/warning also clear 4.5:1 on that stop (light 5.24, 5.14, 4.78, 4.73; dark 8.92, 6.12, 11.53, 10.99); input border keeps 3.29:1 light / 3.15:1 dark. Silk shading is excluded (it raises contrast). The surface is decoration only: no meaning, copy or chart.

## 3. Typography
### 3.1 Families
Three families via `next/font/google` (self-hosted) in `src/lib/fonts.ts`, exposed as CSS variables on `<html>`: **Source Serif 4** (`font-heading`, weights 400/600, italic added 3.6), **Inter** (`font-sans`), **JetBrains Mono** (`font-mono`). Any family is allowed (3.3).
### 3.2 Type scale

| Style | Desktop | Mobile | Weight | Line height | Tracking | Family |
|---|---|---|---|---|---|---|
| Display (home h1) | 112px max (8vw) | 52px | 600 | 0.88 | -0.04em | serif |
| Page title (inner) | 48px | 36px | 600 | 1.1 | -0.02em | serif |
| h2 | 36px | 30px | 600 | 1.15 | -0.015em | serif |
| h3 | 30px | 24px | 600 | 1.3 | 0 | serif |
| Project name (home) | 30px | 30px | 600 | 1.15 | -0.015em | serif |
| Current role (home) | 22px | 22px | 600 | 1.25 | -0.015em | serif |
| Home statement | 48px max (3.5vw) | 31px | 600 | 1.06 | -0.025em | serif |
| Hero role line (home) | 17px | 17px | 500 | 1 | -0.01em | sans + 11px mono parts |
| Target roles (home) | 20px | 20px | 400 | 1 | -0.015em | serif + 10px mono indices |
| Proof number (home) | 56px | 32px | 600 | 0.9 | -0.035em | serif, tabular |
| Lead paragraph (inner) | 20px | 18px | 400 | 1.6 | 0 | sans |
| Body | 18px | 16px | 400 | 1.65 | 0 | sans |
| Body small | 16px | 16px | 400 | 1.6 | 0 | sans |
| UI | 14px | 14px | 500 | 1.4 | 0 | sans |
| Label | 11px | 11px | 500 | 1.3 | 0.14em | mono, uppercase |
| Caption | 13px | 13px | 400 | 1.5 | 0 | sans |
| Record text (home) | 13px | 12px | 400 | 1.6 | 0 | mono, tabular |
| Code inline | 0.9em | 0.9em | 400 | inherit | 0 | mono |
| Code block | 14px | 13px | 400 | 1.6 | 0 | mono |

Home steps: name 52px up to 112px via `clamp(3.4rem, 8vw, 7rem)`; statement 31px up to 48px via `clamp(1.95rem, 3.5vw, 3rem)`; section h2 30px then 36px at `sm`; project title 30px; current post 22px; hero role 17px sans with 11px mono parts. Body small is used for section intros, project summaries, skill values and experience body; identity summary is 15px then 16px at `sm`. Section openers, header role label and hero eyebrow use 0.16em tracking; other labels 0.14em. Where home code and this table disagree, code is truth; differences belong in 21.
### 3.3 Typography rules
Guidance only since 3.3 (1.3); any family, size, weight or treatment is allowed. Current build: serif headings, sans body, mono labels. Body may be centred/left/right/full-bleed; measure 60–70 characters is a suggestion. Faux bold/italic/small caps allowed; `text-balance` on headings and `text-pretty` on paragraphs help. Labels may be any case/size/tracking; numbers in tables, metrics and dates read best in mono `tabular-nums`. Any number of weights; letter-spacing anywhere; all caps anywhere; any text size readable at 375px; non-link underline is valid emphasis. Use curly quotes and apostrophes in all copy (I’m, Airtel’s), straight quotes only in code; en dash for ranges (2023–2025) and a real minus sign for negatives.
### 3.4 Hierarchy on a page
Every page has exactly one `h1`. Headings go in order h1 → h2 → h3; never skip a level to get a size. Fix a wrong size with a class, not a different heading.
### 3.5 Writing numbers and dates

| Item | Format | Example |
|---|---|---|
| Date range | Month Year – Month Year, en dash | Aug 2025 – Jan 2026 |
| Year range | Year–Year | 2023–2025 |
| Percentage | number and % sign, no space | 69.6% |
| Score | label then number | CGPA 7.64 |
| Counts | digits for 10+, words below 10 in prose | 30 to 100+ calls |
| Large numbers | thousands separator | 12,400 rows |

## 4. Spacing
### 4.1 Base unit
4px. Current scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128; arbitrary values allowed, record new repeating ones in 21.1.
### 4.2 Spacing scale in use
`space-1` 4 (icon-text gap); `space-1.5` 6 (optical half-step); `space-2` 8 (label to value); `space-3` 12 (list gap, compact rows); `space-4` 16 (paragraph/form gap); `space-6` 24 (block gap); `space-8` 32 (tablet gutters, group gaps); `space-12` 48 (desktop gutters, large gaps); `space-16` 64 (header to content inner pages); `space-24` 96 (mobile section padding); `space-32` 128 (desktop section padding).
### 4.3 Section padding
96px vertical under 640px; 128px from 640px. Home hero may use up to 144px above the copy. Inner pages use this table; every section opens with a full-width hairline. Record differences in 21.
### 4.4 Vertical rhythm inside a section
Opener to heading 16px; heading to intro 16px; intro to first block 48px; paragraph to paragraph 16px; list item gap 12px; ruled rows 24px padding top/bottom; block to block 48px.
### 4.5 Breakpoints

| Name | Min width | Meaning |
|---|---|---|
| default | 0 | phone, single column |
| `sm` | 640px | large phone, wider gutters |
| `md` | 768px | tablet, wider gutters |
| `lg` | 1024px | laptop: desktop nav, 12-column grid starts, larger gutters/padding |
| `xl` | 1280px | desktop: container reaches 1200px |

Test every page at 375px, 768px and 1280px; also check 320px for overflow and 1920px for runaway stretching.

## 5. Layout
### 5.1 Container
Current container 1200px (`max-w-content`), centred; any width/alignment allowed. Gutters 20px under 640px, 32px from 640px, 48px from 1024px. Never overflow horizontally; wide tables scroll in their own wrapper (13.1).
### 5.2 Grid
12 columns from `lg`, gap 32px; content blocks start and end on column lines. Below `lg`, one column in reading order.
### 5.3 Radius, borders, shadows
Guidance only since 3.3: any radius, border and shadow allowed. Current build: 6px (`--radius`) for small controls, cards and overlays; home bento cards use `rounded-2xl` (10.8px, 25.2). Pills and fully round buttons allowed; 1px `--border` hairlines; inputs 1px `--input`; shadows on overlays today; home bento card `--card` + 1px `--border` + `rounded-2xl`; rule weight 1px today.
### 5.4 Margin spine
Current long-page composition: 12-column grid with a 3-column margin for metadata (section numbers, dates, row labels) and 8 columns of content starting at column 5 (column 4 is breathing room); sections line up down the page. Below `lg`, margin content stacks above what it describes.
### 5.5 Section opener
Format `01 / Selected work` in the margin as a mono label; heading/intro in the content column; full-container rule above; a table/list inside the content column starts its own inset rule. Every anchor target carries `scroll-mt-24` so the sticky header never hides it. Numbering is used on home only; inner pages use a plain mono label such as `About`, no number (any format allowed).
### 5.6 Cover band (home only)
Home hero closes with a three-cell practical band: Based in, Open to relocate, Languages. Hairline-divided, equal width from `sm`; each label carries a 16px lucide icon in `--link`; below `sm` they stack label over value. It sits between identity grid and proof ledger, which is a separate four-cell table. Languages moved here from the toolkit card in 3.6.
### 5.7 Contents index (home only)
Numbered anchor links to home sections in the hero's right margin on desktop, hidden below `lg`; one component, reusable where it helps. Home 2.0 retired it on `/` — current post and proof ledger occupy that column, and no page uses the pattern now.
### 5.8 Alignment rules
Current habits, any alignment allowed: left-align body text (table numbers and row actions right-aligned today); align block edges to the spine or a column line; align with layout, not pixel nudges; repeat structure for like content to keep a page calm.
### 5.9 Page templates

| Template | Pages | Structure |
|---|---|---|
| Home | `/` | working paper board: identity (7), current (5), proof ledger (12), FileFlow (7) + n8n (5) + GitHub row (12), toolkit (12), record (7 + 5), ink contact card (12); see 25 |
| Inner | `/about`, `/experience` | page header, sections on the spine |
| Index | `/projects`, `/blog` | page header, filter dock/bar, bento cards or ruled list |
| Detail | `/projects/[slug]`, `/blog/[slug]` | page header, meta row, article body, related |
| Form | `/contact` | page header, form column, alternative contact column |
| Admin | `/admin/*` | separate shell, see 17 |
| Status | `404`, loading, error | centred single block, see 18 |

## 6. Motion
Animation is allowed site-wide (1.3, 6.5). Only the rank-3 gates in 1.3.1 and 6.6 bind; 6.7 is performance advice. GSAP is not installed (removed in Phase 3 cleanup, 2026-12-25); Motion is the animation library.
### 6.1 Durations and easing

| Use | Duration | Easing |
|---|---|---|
| Hover and press | 150ms | ease-out |
| Color and border change | 200ms | ease-out |
| Entrance reveal | 300ms (300–400ms allowed per 6.5) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Sheet slide | 250ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Availability signal | 1800ms, infinite, 250ms delay | `cubic-bezier(0, 0, 0.2, 1)` |
| Text effect (typing, scramble, split) | 600–900ms total, not per character | ease-out |
| Count-up | 900ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Ambient loop | 4–20s, infinite | linear, or ease-in-out for a pulse |
| Hover tilt / parallax response | 200ms | ease-out |

### 6.2 Lenis
Use `autoRaf`, smooth wheel and native anchor handling (`anchors: false`). Load the chunk on mount so the first wheel gesture is already smoothed; load only on fine-pointer, non-reduced-motion devices, and start/stop live if either preference changes; destroy on unmount. `stopInertiaOnNavigate` resets an in-flight wheel glide when a link navigates; on a `pathname` change call `lenis.resize()` and, for push navigation, jump to the top (history back/forward keeps its restored position). Do not instantiate Lenis at all when `prefers-reduced-motion: reduce` is set. Sticky headers and `scroll-mt` values must keep working with Lenis on and off.
### 6.3 Reduced motion
Every transition and animation collapses to its final state when reduced motion is set, with no animation or waiting. Test with the system setting on before animated work is accepted. `globals.css` carries a global reduced-motion override; component-level paths must still render the final state without JavaScript.
### 6.4 What Phases 1 to 8 shipped (historical)
Until 3.2 motion was limited to hover/focus colour changes, a 1px link underline, a 1px arrow nudge, sheet slide/fade and Lenis smooth scroll. Retired; 6.5 applies to every page.
### 6.5 Allowed from 3.2 (2026-12-03)
Allowed on any public page: entrance reveals (opacity + short rise, 300–400ms, once per viewport entry); sibling staggers of any length/interval; text effects (typing, scramble, split-word/char, morph, rotating words); number count-ups for real figures; looping ambient motion (pulsing signals, drifting surfaces, marquees, rotating rings); the page-wide Grainient surface (2.9 — slow waves + animated grain, 30fps, static final frame under reduced motion); hover/focus micro-interactions (tilt, lift, nudge, underline sweep); parallax and scroll-linked motion including section-scoped pinning (6.8) that does not hijack scroll; chart draw-in, reading progress and page-level fades.

Rules for every item: **reduced motion** renders the final state immediately (6.3); **content first** — text needed for search/understanding is in the HTML and readable before scripts, never hidden until an animation fires; **no layout shift** — never animate `width`, `height`, `top`, `left` or font metrics to make room; **no scroll-jacking** — only CSS `sticky` and section-scoped pinning (6.8); **cleanup** — every timeline, observer and timeout is disposed on unmount; **keyboard parity** — anything revealed or changed on hover also works on focus.

Current implementation: `src/components/motion/reveal.tsx` exports `Reveal` and `RevealGroup` - 12px rise, 300ms, 60ms stagger; the shared scheduler in `src/components/motion/reveal-budget.ts` reserves each animation's actual start/end and caps concurrent reveal animations at `maxConcurrentReveals` (6). Only elements fully below the viewport after mount are armed; a revealed element re-arms after it has fully left the viewport and replays on its next entry; focus inside an element prevents arming or re-arming and reveals it immediately with no delay, stagger or animation; reduced-motion change and unmount clear styles and stop controls. `src/components/motion/animated-content.tsx` is a Motion-based adapted React Bits AnimatedContent (rise + wipe; the `blur` prop stays supported, but no page passes it after the 2027-01-02 scroll-performance pass; content-first below-fold arming; re-entry replay from either direction after fully leaving the viewport, without reverse scrub; focus inside blocks arming and re-arming; reduced motion; shared scheduler; safe subset only - no scrub/disappear/GSAP/`once` toggle, no `trigger="mount"` or lifecycle callbacks; optional `as` for `ul`/`ol`/`dl`/`li` wrappers so direct children can stagger, and `hidden` for filterable bands). Whole-portfolio rollout (2026-12-30): home uses it on Selected work, the Toolkit section opener and the closing contact band shared with About (`distance={16}`, `duration={0.4}`; contact uses `wipe="up"`; Record keeps `RecordMotion` as its sole motion owner and the Toolkit grid/relay keep their own motion); About sections use it (`src/components/about/experience-dossier.tsx`, `src/components/about/skills-matrix.tsx`, `src/components/about/about-background.tsx`, and project cards in `src/components/about/about-projects.tsx` with `as="ul"` and `stagger={0.06}`); Projects archive wraps each card (`src/components/projects/projects-showcase.tsx`); each below-hero band of the FileFlow (`src/components/projects/fileflow/fileflow-case-study.tsx`) and n8n (`src/components/projects/n8n/n8n-case-study.tsx`) case studies has its own wrapper; the Blog index wraps topics/close and each post row (`src/app/(public)/blog/page.tsx`, `src/components/blog/post-list.tsx` with `as="li"`), and Experience wraps each role (`src/components/experience/experience-roles.tsx`, `hidden` on filtered roles); the blog article body, contact page, testimonials, admin and error pages are unchanged. Completed reveals clear their inline opacity/transform/filter/mask on the animation frame after Motion's final write (and immediately on cleanup), momentarily disabling CSS transitions during the clear so the reduced-motion `0.01ms` transition rule cannot hold the hidden values; no wrapper keeps a stacking context or blur filter; scroll-reveal sites no longer pass `blur={6}`, so reveals never animate `filter: blur` over the Grainient canvas. Reading progress is 2px `--link` on public article pages only (reduced motion follows scroll directly). Charts use one 400ms clip reveal, armed only below the fold after mount. Home uses `AnimatedContent` plus the `glance-motion` and `record-motion` islands (25.6, 25.10); no home GSAP import remains.
### 6.6 Never allowed
Hazards, not style preferences; these are rank-3 gates in 1.3.1 and can veto an implementation, never a look or style choice:
- Scroll-jacking, hijacked scroll speed, or JavaScript pinning that blocks native scroll (section-scoped pinning allowed, 6.8).
- Page transition animations that block navigation or delay the next page.
- Custom cursors that hide the pointer, fail 3:1 contrast, or stay on under reduced motion or touch.
- Animation that hides content from crawlers, no-JS users or reduced-motion users.
- Animation of layout properties that causes layout shift.
- Animation that delays or intercepts interaction (buttons and links work immediately).
- Animation that ignores `prefers-reduced-motion`.
- Motion that traps focus or cannot be escaped with the keyboard.

### 6.7 Motion budget
Performance suggestions, not caps: six simultaneous animations is a comfortable ceiling (more is fine if the page feels fast); text effects run once per element unless it genuinely repeats; keep interaction instant; aim for CLS under 0.1 with animations on; off-screen work can wait until scrolled to. Shared values in `src/lib/motion.ts`: `revealDistance` 12, `revealDuration` 0.3, `revealStagger` 0.06, `maxConcurrentReveals` 6, `chartDuration` 0.4, easing `cubic-bezier(0.22, 1, 0.36, 1)`, progress spring.
### 6.8 Pinned exception
CSS `position: sticky` is allowed for section headings and scrollytelling, and section-scoped pinning is allowed for one section at a time (historically GSAP ScrollTrigger, no longer installed). Neither may hijack scroll speed, block native scrolling, trap keyboard focus or run under reduced motion; reduced-motion and no-JS paths show the same content without pinning.

## 7. Patterns for inner pages
Patterns below describe the current build; any equivalent or better pattern is allowed (1.3).
### 7.1 Page header
Label in margin as mono 11px uppercase (`About`), no section number. Page title in column 5: serif 600, 48px desktop / 36px mobile, line-height 1.1, tracking -0.02em, `text-balance`. One intro paragraph below at lead size, ~62 characters wide. Full-width hairline above the header and 96px before the first section. No ledger or contents index today; decoration allowed.
### 7.2 Timeline
One row per entry, newest first, on the margin spine. Date range in margin: mono 14px tabular; title as h3, organisation below in muted text, optional bullets. Hairline between rows, 24px padding above/below. No vertical line, dots, icons or cards today (all allowed). Overlapping periods show as they are in start-date order — never hide overlap. Below `md`, date range sits above the title.
### 7.3 Key-value rows
Label mono 11px uppercase on one third of content width, value body text on two thirds, hairline between rows. Used for skills, personal facts and education details. Below `sm`, label stacks above value. List values are comma-separated, not bullets, unless more than six.
### 7.4 Tags
Plain mono 11px uppercase text separated by 12px; may stack in margin on desktop. Filled chips, pills and borders allowed. Tags never identify a tool alone — the project summary also names it. Projects-index filters are a separate component (7.8).
### 7.5 Lists
Current build: a short 8px rule or small filled square in `--muted-foreground`; emoji and default discs allowed. Item gap 12px, nested indent 24px, numbered lists use mono tabular numerals.
### 7.6 Pull statement
Any number per page. Serif 600, 24–32px, in the content column, 1px rule above. Only a sentence from `PROFILE.md`, never a slogan.
### 7.7 Callout
1px `--border` box on the page surface, 24px padding, 6px radius today; fill, shadow or gradient allowed. Mono label at top (`Note`, `Limitation`). Used in case studies for limitations/assumptions; may appear on home.
### 7.8 Filter dock (Projects index)
Hairline panel above the list holding one button per published tool plus an `All` control. Each tool button carries its mark and name; colour is never the only cue. 3-column grid below `sm`, 6-column row from `sm`; `All` sits in the panel header with project count. Active tool: `aria-pressed`, 1px `--link` border, `--accent` fill; clicking the active tool clears the filter. Every control ≥44px high; tool buttons 56px so marks stay legible. A spec line under the dock names the active tool's role and is a polite live region; visible count (`visible/total`) is mono tabular. Filtering hides cards with the `hidden` attribute (no list-height animation); a visually hidden status announces `Showing X of Y projects`. Filter by tool only; never invent categories no project uses.
### 7.9 Empty and missing content
No real content yet → one honest line ("No posts yet."). Never fill gaps with placeholder testimonials, fake logos or lorem ipsum. `/testimonials` stays hidden, unlinked and `noindex` until a published, consented quote exists.
### 7.10 Skills inventory
Used on About's Skills section; Home presents the analyst stack (25.9). Following the spine (5.4): each category is a 12-column row with its h3 label (serif 24–30px, 600) in the 3-column margin and item rows in the 8-column content column. Each item is a ruled `dl` row: item name in the Education margin-label style (mono 11px uppercase, 0.14em, `text-muted-foreground`); any qualifier at right (2/3) in the institution-line style (Inter 16px, `leading-relaxed`, `text-foreground`), e.g. "scripting, automation, file handling". Rows separated by 1px `--border` hairlines with 24px vertical padding. Order: Databases and querying, Programming, Data and spreadsheets, Analytics and automation (analyst stack first), then Tools, Soft skills, Languages. Below `lg` h3s stack above rows. No stars, percentages, bars, grouped tags or flat comma lists today; any is allowed if it reads better.

## 8. Buttons and links
### 8.1 Button hierarchy
Primary: solid `--primary`, `--primary-foreground` text — main action (more than one allowed). Secondary: outline `border-input`, foreground text — second action. Tertiary: text link with icon — quiet actions such as resume. Destructive: solid `--destructive` — admin delete, usually after confirmation.
### 8.2 Button specification
Height ≥44px, horizontal padding 20px, radius 6px, UI text 14px/500, sentence-case verb label ("View projects", "Send message"). Optional 16px lucide icon: after label for forward actions, before for download; `aria-hidden`. Hover → `--primary-hover`, 150ms. Focus: 2px `--ring` with 2px offset, never removed. Disabled: label readable at 3:1+ and reason stated nearby when not obvious. Pressed: 1px settle `translate-y-px`, 150ms (scale/bounce allowed). Loading: label becomes a verb ending in "ing" and the button is disabled; no spinner without text. Navigation uses `a` styled as a button; actions use `button`. Sizes: xs 28, sm 36, default 44, lg 48.
### 8.3 Links
Inline prose links underlined today in `--link` with the same focus ring; any treatment keeping links distinguishable without colour alone is allowed (11.5). Hover → `--link-hover`; underline thickness unchanged. External links show a small `ArrowUpRight`, open in a new tab with `rel="noopener noreferrer"`; icon `aria-hidden`; link text makes sense alone. Never "click here". A whole row may be one link with a concise `aria-label` and a focus ring around the whole row. Download links carry `download` and name the file type ("Download resume (PDF)").
### 8.4 Link text rules
Link text stands alone out of context ("View project" is fine when the row title is inside the same link or the `aria-label` names the project). Do not link entire sentences in running text. Never use a bare URL as link text unless the URL is the content.
### 8.5 Action group (home hero CTAs)
Hero actions form one aligned group, not separate controls. One wrapped row, vertically centred on the 44px baseline (8.2), gap 12px. Forward actions carry a 16px trailing `ArrowRight` (`aria-hidden`, nudges 2px right in 150ms on hover). A quiet tertiary action (resume download) sits in the same row after a 1px × 24px `--border` hairline at `sm`+; below `sm` the divider hides and it wraps to its own left-aligned line. Resume renders only when `RESUME_URL` is set (else link and divider omitted); external URLs use `target="_blank"`, `rel="noopener noreferrer"`, label "View resume (PDF)". Tertiary hover: muted → foreground plus 1px underline. Full-width slabs and stacked groups allowed; every target meets 44px. The single 2px `--ring` focus ring comes from the global `:focus-visible` rule in `globals.css`, appearing once per button/link/action.

## 9. Navigation pieces
### 9.1 Nav link
14px/500 Inter. Muted by default, foreground on hover and when current. Current item: 1px foreground underline inset from text edges plus `aria-current="page"`. Hover and keyboard focus show the same underline at 40% opacity. 44px hit height.
### 9.2 Navigation items
Home, About, Projects, Blog, Experience. Contact is not a row: it is the header's single primary action (solid button) and the mobile sheet's full-width button, so the destination never appears twice. Testimonials and Admin are not in nav; Admin is direct-address only. No site deploys publicly with a nav target missing.
### 9.3 Theme toggle
Icon-only ghost button: 44px through tablet, 36px at desktop. Label describes the action ("Switch to dark theme" / "Switch to light theme"). Moon/sun icons swap via CSS classes so no flash on load. Desktop: follows availability line and precedes primary action. Mobile: first control in the bar.
### 9.4 Mobile menu
shadcn Sheet from right, 85% width, max 320px; row list scrolls, footer stays at bottom. Header: serif site name, mono role label below, hairline; close button 44px and first focus stop. Five rows, 56px high, hairline-separated: decorative mono index (`01`–`05`), label, 16px arrow nudging 1px on hover. Footer: availability line, location and relocation line, full-width Contact button, GitHub and LinkedIn text links with 44px hit height. Focus trapped while open; Escape closes; focus returns to menu button; choosing a row or Contact closes the sheet. Current page underlined as on desktop. Overlay uses `--overlay`. Menu button has accessible label ("Open menu") and `aria-expanded`.
### 9.5 Skip link
First focusable element on every page; hidden until focused, then visible top-left with a clear background and standard focus ring. Targets `main` with `id="main"`.
### 9.6 Breadcrumbs
Detail pages only: `Projects / FileFlow`. Mono 11px uppercase, muted, last item plain text with `aria-current="page"`. Not on top-level pages. The project detail page imports `project-nav.tsx` (15.2).
### 9.7 Pagination
Only if the blog or project list grows beyond twelve items. Previous/next as text links with arrows plus current page number in mono; a page-number strip of any length is allowed.

## 10. Icons and imagery
### 10.1 Icons
lucide-react at 16px beside text and 20px standing alone today; any icon set, size, stroke or emoji allowed. Decorative icons `aria-hidden="true"`; meaning-carrying icon-only controls have an accessible label. Brand logos, hand-drawn marks and emoji allowed. Icon colour follows surrounding text or any colour the design needs.
### 10.2 Images
`next/image` with explicit width/height (or `fill` in a sized container) so nothing shifts. Meaningful images get useful alt text; decorative images get empty alt. Borders, frames, shadows, tilt and filters allowed. Screenshots crop to the relevant area and show real data only; device mockups are decoration, never a substitute for real output. Add a caption (13px, muted) when needed. Compress to modern formats; hero/header images optional.
### 10.3 Portrait photo (optional)
A photo may appear anywhere, including the home hero, at any size, with any border, filter or overlay; keep alt text and a sensible crop. The home lanyard uses the owner's portrait inside the rendered card face (25.4); raw portrait files stay gitignored.
### 10.4 Favicon and social image
Favicon: `src/app/icon.svg`, a serif "K" monogram on paper colour; default Next `favicon.ico` removed. Social share image: currently plain paper background, name in Source Serif 4 SemiBold and a sans title line; any artwork/gradient/decoration allowed. `src/lib/og.tsx` renders one shared 1200×630 card; stable route handlers `/opengraph-image` and `/twitter-image` serve it so every page references the same URLs. Satori cannot read CSS custom properties, so the card uses literal light-theme values from `src/lib/brand-colors.ts`; keep in sync with `:root`. OG font asset loads at module scope, build-time only.

## 11. Accessibility
Target: WCAG 2.2 level AA on every page, in both themes.
### 11.1 Structure
One `h1` per page; headings in order. Landmarks `header`, `nav`, `main`, `footer`; one `main` per page with `id="main"`. Sections carry `aria-labelledby` pointing at their heading. Lists are real lists; tables real tables with header cells.
### 11.2 Keyboard
Everything reachable/operable by keyboard in logical order. Tab order: skip link, wordmark, navigation, theme toggle, menu button, content, footer. No keyboard traps except inside open dialogs/sheets, where focus is contained on purpose and released on close. Interactive elements respond to Enter; buttons also to Space.
### 11.3 Focus
Visible 2px ring in `--ring` with 2px offset on every link, button, input and summary; another visible treatment is allowed at 3:1 contrast. Never remove a focus indicator; never animate the ring. Ring contrast ≥3:1 against surrounding colour in both themes. After a route change move focus to the page `h1` or `main` (`RouteFocus`).
### 11.4 Targets and text
Touch targets ≥44×44px. On fine-pointer desktop controls may go to 24px with 24px spacing (WCAG 2.2 AA target size); dense admin tables may use 36px. Body text ≥16px on mobile. Allow 200% zoom without loss of content/function; never disable pinch zoom. Reflow to one column at 320px without horizontal scrolling, except data tables and code blocks which scroll in their own wrapper.
### 11.5 Color and contrast
Use measured values in 2.4: text 4.5:1, large text 3:1, interface boundaries 3:1. Never communicate state with colour alone; errors have icon and text, active filters an underline.
### 11.6 Motion
Respect `prefers-reduced-motion` everywhere (6.3). No content flashes more than three times per second. No autoplay media.
### 11.7 Forms
Every field has a visible, persistent label above it; placeholders are examples, never labels. Errors announced to assistive technology and linked to their field (14).
### 11.8 Text alternatives
Images, charts and diagrams have text alternatives. A chart also has a short written summary of its finding and, where practical, a data table. Icon-only buttons have an accessible name.
### 11.9 Language and metadata
`<html lang="en">`; every page has a unique, descriptive title. Page changes are announced to assistive technology through normal navigation and focus.
### 11.10 Testing routine for each phase
Tab through the whole page with keyboard only; turn on OS reduced motion and reload; zoom to 200% and reflow at 320px; check both themes for contrast on every new component; run ESLint with `jsx-a11y` and fix every warning; describe the result in words at 375px and 1280px.

## 12. Header and footer
### 12.1 Header
Height 64px mobile / 72px desktop; sticky top; 1px bottom border. Background: solid `--background` fill so it composites once over the animated Grainient canvas instead of re-blurring every frame; any header treatment allowed (tint, gradient, shadow, glass), but keep the public header free of backdrop blur over the canvas. Contents left to right: wordmark (serif ~20px) with a 1px vertical divider and mono role label at `md`; navigation pushed right; 1px divider; mono availability line marked by a 4px `--link` square at `xl`; theme toggle; Contact primary action at `lg`. Availability is text plus square, never colour alone. Contact is a link styled as a button (44px, 8.2), not a sixth nav row; it carries `aria-current="page"` on `/contact` and keeps its normal fill. Density ladder: under `md` only wordmark, theme toggle, menu button; role label at `md`; navigation, divider and Contact at `lg`; availability line at `xl`. At 768px the sheet carries navigation and Contact because five links plus the action do not fit. Nothing overflows at 1024px; if it does, hide the role label before the action. The earlier translucent backdrop blur was replaced with solid `--background` on 2027-01-02 for scroll performance.
### 12.2 Footer
1px top border; 14px muted text; copyright left, links right on one baseline. Links are plain text with a small external arrow and 44px hit height: GitHub, LinkedIn. No email address and no phone number — the contact route and validated form are the only contact path shown. Below `md`, copyright sits above the links.
### 12.3 Shell behavior
Header and footer render on every public page; admin uses its own shell. `main` fills remaining height so the footer sits at the bottom on short pages.

## 13. Data presentation
An analyst portfolio, so tables, charts and code are first-class content.
### 13.1 Tables
Real `table` elements with `thead`, `th scope` and a `caption` or nearby heading. Numbers mono `tabular-nums`, right-aligned; text left-aligned; header labels mono 11px uppercase. Current build: 1px hairline between rows, `--muted` header fill with 1px rule below; zebra stripes, vertical rules and cell borders allowed. Row padding 12px vertical / 16px horizontal (8px vertical compact). Wide tables scroll inside a wrapper with `overflow-x: auto`, a visible focus ring, `tabindex="0"` and a label so keyboard users can scroll. State units in the header (`Revenue (INR)`), not every cell. Show a source line under the table (`Source: ...`, caption style). Sample or synthetic data is labelled plainly next to the table.
### 13.2 Charts
Colours come from `--chart-1` to `--chart-5` today; any palette, order, gradient or hard-coded colour allowed. Title states the finding, not the topic ("Orders peak on Fridays", not "Orders by weekday"). Axes have labels with units; gridlines 1px `--border`, horizontal only today. 3D, gradients, shadows, pie charts of any size and dual axes allowed. Never rely on colour alone: direct labels at line ends or distinct markers; vary line style when series cross. Bars usually start at zero; a line may start above zero when the axis break is obvious. Include a one-sentence written summary under every chart, and the underlying table (or link) where practical. Include source line and time period in caption style. Charts have an accessible name and long description (`aria-describedby` to the summary), and repeat values in a visually hidden table. Animation: lines/bars draw in once, 400ms, only with reduced motion off. Charts are hand-built server components in `src/components/blog/`: `BarChart` uses HTML/CSS bars, `LineChart` inline SVG 1–3 series with distinct styles/markers, both reading `--chart-1..5`. `chart-draw-in.tsx` wraps `BarDrawIn` (clips bars upward) and `LineDrawIn` (clips lines left-to-right): one 400ms run after mount, only when the chart starts below the fold; server HTML, no-JS and reduced-motion views show the complete chart; admin preview passes `animateCharts: false` so `/admin` runs no chart motion.
### 13.3 Data stories
A case study with a chart follows: question, data, method, finding, limitation. Never present a result the analysis did not produce. Mark unknown numbers as TODO in development and remove the section before launch if it cannot be filled with real data.
### 13.4 Code blocks
Mono 14px (13px mobile), line-height 1.6, on `--muted` with 1px `--border` outline, 6px radius, 16px padding. Horizontal scroll inside the block today; wrapping SQL/Python allowed. Language label mono 11px uppercase top right (`SQL`, `Python`). Copy button optional — if added it needs an accessible label and non-colour-only confirmation; Phase 8 has none. Syntax highlighting uses two-tone tokens: keywords `--link`, comments `--muted-foreground`, strings `--chart-3`, rest `--foreground`; check both themes. Current implementation: hand-written SQL/Python tokenizer in `src/lib/blog/highlight.ts`; unknown languages render plain. Inline code mono 0.9em on `--muted`, 2px radius, padding 2px 4px. Show real, runnable code only; long listings link to the repository instead of pasting hundreds of lines.
### 13.5 Metrics
A metric is a mono number 32–48px with a mono label below, in a hairline-divided row today; icons, cards and arrows allowed. Only real figures from `PROFILE.md` or a real analysis. Never present decorative numbers as real; decorative figures must be labelled as illustration. The Airtel call volume (30 to 100+ calls per day) is the only figure on the resume today.

## 14. Forms
Used on `/contact` and across the admin area.
### 14.1 Fields
Label above the field, 14px/500, always visible. Input 44px high, 1px `--input` border, 6px radius, 12px horizontal padding, `--background` fill; textarea min-height 144px. Optional helper text in caption style below label/field. Required fields say "Required" in the label, not just an asterisk. Placeholder is an example only, never the only label. Field gap 24px; group gap 48px.
### 14.2 States
Default `--input` border; hover border darkens one step; focus 2px `--ring` outline with 2px offset, border stays; invalid `--destructive` border with error text and icon below; disabled muted text, no pointer, reason nearby when unclear; success confirmation below the form with check icon and text.
### 14.3 Validation
Zod schemas shared client/server; server is final authority. Validate on blur and submit, never while first typing. Error text says what is wrong and how to fix it ("Enter an email address like name@example.com."), no blame or jargon. Errors linked via `aria-describedby` and announced in a live region. On submit with errors, focus moves to the first invalid field and a summary appears above the form.
### 14.4 Contact form specifics
Fields: name, email, message; optional subject allowed, nothing else. Hidden honeypot (never visible to people or AT) plus server-side Upstash rate limiting. Sending shows "Sending" and disables the form; success replaces the form with a short confirmation and home link; failure keeps entered text and shows a plain error with retry. Destination comes from `CONTACT_EMAIL`, never written into the page. State a reply time only if true; otherwise omit it.
### 14.5 Privacy
A short truthful note beside the form says the message is used only to reply and is not shared. Collect nothing beyond the three fields.
### 14.6 Contact page layout (2026-12-10)
Owner-supplied mock rebuilt in the site system (not pasted). `/contact` is a 5/7 split at `lg`. Left: availability pill, `Start a conversation` h1, relocation sentence with amber mark, two honest fact tiles, form-only reply card, base/relocation/local-time definition list, GitHub and LinkedIn rows. Right: validated form card with 4px primary top rule. Mode control: `Message` and `Request intro` are pressable buttons with `aria-pressed`, not ARIA tabs; intro mode reveals three preferred windows (weekday morning, afternoon, evening; IST) and changes the submit label — the selected window is appended to the message as a preference; nothing is booked and no reply time is promised. Topic chips set only the optional subject from the three target-role names plus `Project question`. The mock's published email + copy control and "Replies within 24-48h" tile are removed (14.4, 20, rank 2); the email block becomes a form-only `Replies by email` link to `#contact-form`. Message counter caps UI at 500 characters while shared schema accepts 2000. IST clock is a client island; server HTML shows `IST (UTC+5:30)`. Both columns settle once at 240ms under `no-preference` and render final under reduced motion. Interaction fix: RHF `setFocus` replaces local refs that blocked field registration.

## 15. Projects and case studies
### 15.1 Projects index
Page header with mono eyebrow, `Projects index` h1, published intro, and the filter dock in the right column from `lg` (7.8). Below, one bento card per published project; each card is an `article`, not a single anchor (it holds real filter controls/sample content), and the titled CTA routes to `/projects/[slug]`. FileFlow: full-width 5/7 split (narrative + spec chips left, three-view sample workbench right, labelled sample with synthetic names). n8n: full-width with narrative/tool chips above a five-stage pipeline; the inspector describes the selected stage and shows no invented score or timing. Earlier portfolio: 6/6 split with a decorative interactive grid labelled as illustration. Dock and card tool chips drive the same filter. Order is relevance to analyst roles, not date.
### 15.2 Project detail
Meta row (mono labels): Type, Tools, Status, Links. Body order: **Summary** (two sentences on what the project is); **Problem** (what needed doing and for whom, only if known and true); **Approach** (what was built/analyzed and how); **Tools** (names and why each was used); **Result** (only real outcomes; if none measured, "No measured result yet."); **What I learned** (short, specific); **Links** (repository and live demo where they exist). Each section is an h2 with the section opener pattern; TODO facts never ship. `/projects/fileflow` and `/projects/n8n-ai-career-platform` use the explanation layouts (15.6, 15.7); other slugs keep this ruled body (`project-detail.tsx`), with previous/next navigation from `src/components/projects/project-nav.tsx`.
### 15.3 Honest framing
Say "personal project" where true; never imply clients, users or revenue. The n8n + Ollama project is an automation project — describe it as automation, never stretch it into analytics. The earlier portfolio is a front-end project in HTML and Tailwind CSS.
### 15.4 Analysis case studies (add as they are created)
Follow 13.3 (question, data, method, finding, limitation). Include dataset name, source, licence and row count. Show the SQL or Python that produced the result (code block or link). Include one chart or table stating the finding with a written summary. State limitations plainly; recruiters trust candidates who name what the analysis cannot show.
### 15.5 Media
Screenshots show real output where they claim to; crop to the relevant area, add alt text and caption. Stock imagery and device mockups allowed as decoration.
### 15.6 FileFlow explanation page
`/projects/fileflow` only (`fileflow-case-study.tsx`). Owner-supplied complete page; site header, breadcrumb and footer stay; mock header, segmented nav, theme toggle, back link and footer are not duplicated. **Hero:** two mono badges (`01 · File automation`, published status), a Python badge, h1 `FileFlow explanation`, published summary, jump link to walkthrough, four spec tiles (SHA-256, EXIF, two-phase verify, log + report), record line with status/result/tool carrying the honest database `No measured result yet.` **Before/after:** sample inbox, two-phase hub, sorted tree; a toggle highlights the duplicate pair by border colour with no motion; synthetic names, caption says so; file sizes shown as type tags. **Five-step inspector:** WAI-ARIA tabs (vertical, roving tabindex, arrow/Home/End), each step showing file name, badge, five-segment rail, Python sketch, sample output and visible note `Illustrative sketch of the approach, not the submitted source.` No run count, timing or version. **Reliability/modules:** two-phase explanation with sample error state (`PermissionError`, original kept) and `Sample state` caption; module chip row drives a live readout labelled `Illustrative module sketch.` **Concept prompt:** a two-column band after the reliability/modules cards pairs the two-phase safety note with an interactive AgentGate prompt (`Organize this folder?`, once/session scope, Allow/Deny, receipts and Undo), captioned as a concept FileFlow does not ship today; no files are read or touched. **Next project:** from published `sortOrder`, correct as the archive grows. **Copy:** all prose restates `PROFILE.md`; implementation detail only in labelled sketches; nothing claims a measured result.
### 15.7 n8n AI Career Platform explanation page
`/projects/n8n-ai-career-platform` only (`n8n-case-study.tsx`); same rules as 15.6. **Hero:** two mono badges (`02 · Automation & local AI`, `5-stage pipeline · Local model`), published tool pills (n8n, Ollama, Google Sheets), h1, published summary, jump link, four spec tiles (orchestration, local inference, deduplication, destination), record line with status/result/tools. **Five-stage band:** the mock's measured-impact proof numbers and timed before/after chart become an honest "One run, five stages" card and qualitative "Review effort" card; comparison captioned as not a measured time saving. **Workflow/inspector:** five WAI-ARIA tabs (horizontal desktop, stacked mobile, roving tabindex, arrow/Home/End); node graph, sample funnel with no counts, channel/output card and JSON payload sketch share one tabpanel; notes `Illustrative funnel shape for one run. No counts are shown.` and `Illustrative sketch of the pipeline, not captured output.` **Scorer/sheet:** three sample listings drive a live readout with score bar and skill chips; sheet preview lists the same synthetic rows; captions `Sample listings and scores are synthetic. No measured results are shown.` and `Illustrative sheet preview with synthetic rows.` **Keyword review:** a full-width two-column band between the workflow/inspector and scorer/sheet sections: eyebrow `Illustration · concept keyword review`, heading `Reviewing extracted keywords`, body restating the `PROFILE.md` prompt engineering and code-level filtering fact and saying the editor is a concept, not a workflow screen. The right column hosts an adapted React Bits RewriteDiff (typed client leaf at `src/components/motion/rewrite-diff/`, tokens from `globals.css`, roving tabindex + arrow-key focus, 44px controls, reserved slot, reduced-motion instant) showing the synthetic keyword line `ms excel / advanced excel, sql` → `Microsoft Excel, SQL`, captioned `Synthetic keyword line, not resume data or captured model output. Illustration only.` Source attribution lives in `THIRD-PARTY-NOTICES.md`. **Context budget:** mounted on `/projects/n8n-ai-career-platform` between `EngineeringNotes` and `ConceptGate` (`n8n-case-study.tsx`; band `src/components/projects/n8n/context-budget.tsx`, copy `n8nContextBudget` in `src/lib/n8n-platform.ts`), after the architecture notes and before the concept prompt, a full-width two-column band: eyebrow `Illustration · concept context budget`, heading `How a resume and listing could share a context window`, body saying that in the scoring stage Ollama reads each listing against the resume locally, that the concept shows how a prompt, resume extract, job listing and scoring instructions could share one fixed token budget, and that the counts are synthetic and not a workflow screen. The right column hosts an adapted React Bits ContextMeter (typed client leaf at `src/components/motion/context-meter/context-meter.tsx`/`.css`, theme tokens from `globals.css`: `--record-1..4`, `--muted`, `--foreground`, `--destructive`, `--card`, `--border`, `--ring`), captioned `Synthetic token counts for a 10,000-token illustration budget. Not the model's limit or captured usage.` Shown open by default (`defaultOpen`, `showRemaining`): title/aria-label `Illustration context window`, 10,000-token limit, 48 segments, radius 22, width 320, duration 360; items Prompt rules 1,200, Resume extract 2,400, Job listing 3,100 and Scoring instructions 1,100 (7,800 total, 78% used, Available 2,200 tokens); `role="group"` breakdown with token-unit `aria-label`s; `aria-describedby` on toggle and group links to the visible note `n8n-context-budget-note`; 44px rows, 2px `--ring` focus rings, Escape closes/unpins and returns focus to the toggle, collapsed clip is `inert` and `aria-hidden`, `onSelect` reports the normalized item or `null`, and reduced motion uses `duration 0` with Motion. The ContextMeter root renders at its natural height (no 22.5rem stage/min-height and no external slot wrapper). The band's right column reserves the expanded height on the wrapper holding meter and caption (`min-h-[27.5rem] min-[360px]:min-h-[25rem] min-[390px]:min-h-[26rem]`, `gap-3`, `lg:col-span-5`), keeping the caption 12px under the card in both states with slack below so content below the section never shifts on toggle; at 300px or less container width row bars hide, and at 310px or less the open heading and caption wrap with `text-wrap: balance` (at 320px viewport `7,800 / 10,000 tokens` balances onto two lines instead of orphaning `tokens`). Source attribution lives in `THIRD-PARTY-NOTICES.md`. **Architecture notes:** three cards (local model over cloud API, company + role dedupe, Google Sheets as review surface) limited to the published approach. **Concept prompt:** after the architecture notes, a two-column band shows an interactive AgentGate prompt (`Let Ollama read the resume?`, scopes `This run` / `This session`, `Allow locally` / `Deny`, local-read receipts and Undo), captioned as a concept and not a workflow screen; no resume data is read. **Navigation:** shared `project-nav.tsx` derives previous/next from `sortOrder`; FileFlow falls back to `All projects` (no predecessor). **Copy:** no run counts, timings, cost figures, model versions, score thresholds or "production" claims. The mock's "Llama 3.1", "50 scraped", "11 dupes", "39 scored", "14 logged", "Row #148", "95%", "1.4s", "$0.00" and "fit score ≥ 75" are not published facts and must not reappear; all prose restates `PROFILE.md`.

## 16. Blog and long-form text
### 16.1 Article layout
Page header with title, date (mono) and reading time (mono), then body in a single column of 62–70 characters on the spine's content column. Body 18px desktop / 16px mobile, line-height 1.65. In-article headings: h2 serif 32px, 64px above / 16px below; h3 serif 24px, 40px above / 12px below.
### 16.2 Elements
Paragraph 16px gap, left-aligned. Blockquote 1px left `--border` rule, 24px left padding, serif 20px (quotation icon allowed). Lists 7.5; inline code and code blocks 13.4; tables 13.1. Figure: image or chart with caption in caption style below. Horizontal rule 1px `--border`, 64px space above/below. Footnote numbered in mono, listed at the end under a rule.
### 16.3 MDX components
Fixed component set `DataTable`, `BarChart`, `LineChart` plus standard Markdown elements; `remark-gfm` adds tables and footnotes. Arbitrary HTML and unknown JSX are rejected. Authoring guard (`guardMdx`) rejects imports/exports, raw HTML, level-1 headings and `{...}` child expressions; attribute expressions are allowed only on the three custom components. Headings h2–h4 get stable anchor ids (`rehypeHeadingIds`); existing ids such as the GFM footnote heading are preserved. `@mdx-js/mdx` 3.1.1 `evaluate()` runs in a server-only module (`src/lib/blog/render-mdx.tsx`) at request time; no `next-mdx-remote`. `savePost` runs `validateMdx` with the same guard/plugins before writing; `/admin/posts/[id]/preview` is admin-only and `noindex`.
### 16.4 Metadata
Each post has a title, description of at most 160 characters, date, and tags from the same vocabulary as projects. Only finished posts are published; drafts are never listed or indexed.
### 16.5 Reading aids
A 2px `--link` reading progress bar renders on public `/blog/[slug]` pages only, never in admin preview; under reduced motion the spring is bypassed and the bar follows scroll directly. Floating share buttons, popups and newsletter modals allowed if they never block navigation or trap focus.

## 17. Admin area (Phase 7)
Protected by Auth.js (`next-auth@beta`, GitHub OAuth allow-listed on `ADMIN_GITHUB_ID`, JWT sessions, no adapter, `trustHost: true`, `src/proxy.ts` + `requireAdmin()` in every admin action and data function). Not linked from public navigation, `noindex`. Own simple shell: second root layout `src/app/admin/layout.tsx` (includes `<html>/<body>`), no public header/footer; header with site name, signed-in state and sign out; tabs Projects, Posts, Testimonials, Messages, Status. Five tabs do not fit at 375px, so the tab list wraps (`gap-x-4 gap-y-1`, `min-h-12` bar) rather than scrolling sideways. Does not follow the editorial grid; may use shadcn defaults for tables, dialogs and forms inside the same colour/type/radius tokens. Denser layout allowed: 36px controls with 24px spacing, 14px text. Destructive actions confirm in a dialog naming the item. Every form uses 14 validation and shared Zod schemas (`src/lib/schemas/admin.ts`); status tokens plus text give feedback. No secrets displayed or logged; env values stay server-side; public pages never import admin components. Public routes live under `src/app/(public)/`; the second root layout requires `globalNotFound` + `src/app/global-not-found.tsx` (experimental flag).
### 17.1 Status editor
`/admin/status` edits the single `SiteStatus` row (`id = 1`: `label`, `tone`, `visible`, `updatedAt`) feeding the home cover header (25.4); `saveStatus` upserts and revalidates `/`. Client island `status-form.tsx` over `getAdminStatus`/`saveStatus`, rebuilt from owner-supplied Stitch screen "Admin Status — Koushik C (Premium Interactive Studio)" (`a2628eb6405143a1abd22cd4b2b22c04`, revised 2026-12-17), no new dependency. Header: serif "Status", availability line, Reset and Save status. Two-column studio grid from `lg` (7/5), stacked below. Left Card 01: `01` badge, activity icon, Presets pill, `Status line (Required)` input with live `n / 60` counter and progress bar, "Shown after Profile" hint, four quick-fill chips in a labelled group (mock's unsupported chips/presets replaced by `PROFILE.md` facts: Open to Data Analyst / Business Analyst / MIS Analyst roles and Working at ObjectWays; chip fills line and sets matching tone; Presets cycles three compact profile lines including relocation cities line). Card 02 Lamp Tone & Visibility: three native radio tone cards (Available / Working / Closed) with icon, 8px tone dot, description, selected check, plus native `role="switch"` visibility checkbox (off leaves only `Profile` in preview header; row kept). Right sticky preview from `lg` (`top-32`): `Live Home Cover Preview` (or `Home Cover Preview` when hidden/empty), `Home cover` tag, Live/Hidden chip, `status-dot-grid` backdrop, miniature cover header with `Profile / dot + uppercase line`, skeleton placeholders, explanatory line, footer `Public header bar` with real `View home` link to `/` (mock's `koushikc.dev` domain not reproduced), then full-width Save. Both Save buttons submit react-hook-form + shared `statusSchema` (trimmed required, max 60): server field errors map to inputs and focus first invalid; polite toast (4s, cleaned up) announces success and calls `router.refresh()`. Reset restores saved values; reduced motion disables progress/card-shadow transitions. Mock header/footer omitted (admin layout supplies shell).
### 17.2 Projects workspace
`/admin/projects` is a workspace, not a table; every number/control reads real data, nothing mocked. KPI strip of four tiles (total, published, featured, drafts) from rows; published tile shows real "N% live" (or `None yet` when empty); 2×2 below `lg`, four across from `lg`. Toolbar: segmented `All / Published / Featured` chips with counts, search matching title or slug, `Order: Asc/Desc` sort toggle, grid/list switch. Search focuses on `Ctrl K`/`⌘ K`; hint label follows platform via `useSyncExternalStore` (no hydration mismatch). Filtering/sorting are pure functions in `src/lib/admin/project-list.ts` (`project-list.test.ts`), browser-only, never hitting the DB. Card: wireframe preview strip (file tree for FileFlow, node path for n8n, neutral page otherwise — decorative, `aria-hidden`, labelled by heading), live/draft pill, copyable path, status/tools line, order stepper, publish and featured switches, edit link, confirming delete dialog. Stepper calls `moveProject`, renumbering the whole list in one transaction; disabled while a search/filter is active because moving a filtered list is ambiguous. Publish/featured switches call `setProjectPublished`/`setProjectFeatured` and refresh the route so public pages and KPIs update together; one polite live region reports the result (toast never the only feedback). Grid one column below `md`, two above; list keeps a 256px thumbnail rail from `sm` and stacks otherwise; dashed "New project" row closes both views.
### 17.3 Sign-in
`/admin/signin` is a split card: brand header with theme toggle; always-dark information panel (navy in light theme, night in dark) listing modules, GitHub-only access and no-index rule (`admin-auth-panel` in `globals.css` with local token overrides); plain form panel with GitHub button, access-denied alert, note that the button reveals nothing until GitHub confirms the account, and a back link. No security claim, badge or lock icon unless true of this build. Sign-in renders alone, without admin chrome.
### 17.4 Project editor
`/admin/projects/new` and `/admin/projects/[id]/edit` render one client island (`project-form.tsx`) in a studio layout on admin tokens. Header: back link, title/subtitle, Cancel and Save, readiness row (three section dots follow card headings Core Identity, Narrative, Links & Publish and switch on with content; bar and `n/4 required` count only the four required fields title, slug, summary, result). Two columns from `lg` (8/4): left Core Identity (title, slug, status, type, tools), Case Study Narrative (five counted textareas), Links & References; right Publishing & Visibility, Live Card Preview, save/cancel bar (sticky from `lg`, stacked otherwise). Title generates slug until slug is edited; clearing restores generation. Status is a native radio group styled as four pills (plus stored value when a row holds a custom status): one real control for pointer, keyboard and screen reader. Tools are chips added with Enter/comma, removed with Backspace or chip button, sent as the existing comma list; type suggestions only fill the field and never add a fact. Published/featured are native checkboxes with `role="switch"` and CSS track; sort order is a 0–999 stepper; all submit via `saveProject` and shared Zod schema. Preview reads live form values, never stored content (status, featured star, title, `/projects/<slug>`, tool chips); wireframe banner is decorative and `aria-hidden`; narrative card carries a `Plain text` chip because those columns render plain on the public page — no Markdown claim. Client validation prints one message per field and focuses the first invalid; the summary alert is reserved for Server Action errors, so no fake saved toast. Helpers `slugifyProjectTitle`, `countWords`, `projectReadiness` in `src/lib/admin/project-form.ts` (`project-form.test.ts`).
### 17.5 Posts workspace
`/admin/posts` renders one client island (`posts-workspace.tsx`) over `getAdminPosts()` rows. Header: title, real rule ("Published posts appear on the public blog"), `New post` with visible `N` key (`N` opens the editor unless focus is in a field, dialog open or modifier held; `Ctrl/⌘ K` focuses search). Four KPI cards: total, published (`None live` or `Live on /blog`), drafts (`In progress`), `Public blog` card with real link to `/blog`; a zero count says so. Toolbar: status pills with live counts, search over title/slug/tags, native sort select (newest, oldest, title A–Z), grid/list switch. Pills are a pressed-button group, not tabs (no tab panels behind them). Empty state: dot-grid panel with decorative MDX wireframe card (`aria-hidden`, sample table/bar/line tiles) and visible `Illustration · sample components, not live data` caption, copy, four template chips, primary CTA. Chips open `/admin/posts/new?template=…` and prefill a section outline from `src/lib/admin/post-starters.ts` (prompts, not claims). Cards (grid from `md`, list below) show MDX badge, date, title, description, up to four tags, `/blog/<slug>`, publish switch wired to `setPostPublished`, Preview, Edit, confirming Delete; published rows link to the live post. `setPostPublished` stamps `publishedAt` on first publish and keeps it on unpublish, then revalidates `/blog`, the post, sitemap and admin list. Dates formatted from stored `YYYY-MM-DD` in `src/lib/admin/post-list.ts` (`post-list.test.ts`) so server and client print the same string.
### 17.6 Blog analytics panel
Once `/admin/posts` has at least one row, server-rendered `post-analytics-panel.tsx` takes the slot above the cards; with zero posts the illustration/template chips stay (a chart of an empty blog is not a reading aid). Not a client island: renders on server, no hydration, works with scripts off. **Views by post:** bars for the five most-read published posts, all-time; axis labels real max, half and zero; each bar carries full title in `title` attribute, figure `aria-label` lists every value. **Views per day:** one line for last 30 days as inline SVG with `vector-effect="non-scaling-stroke"` (stroke stays 2px at any width); straight segments, not a smoothed curve, so peaks sit where data puts them; peak day and window total printed above/below. **Recent posts:** five rows — Title & slug, Tags, Status, Views, Est. read, Published, Edit/open actions; table scrolls inside its own card, page never scrolls sideways. Zero data is a message, never a flat line: "No views recorded yet", "Nothing in the last 30 days", "No posts published yet". `Est. read` is the only derived number: `proseWordCount()` on stored MDX (frontmatter, imports, exports removed, then public blog's `countProseWords`: fenced code, JSX tags, link URLs and Markdown syntax dropped) at 200 wpm, stated in footnote; no engagement % or real-time figure because nothing measures them. Counting: `PostView` one row per post per day (`@@unique([postId, day])`, cascade delete). `POST /api/views/[slug]` upserts `count + 1` for a published slug only; `ViewBeacon` fires once per browser session after mount. A Server Component render cannot count (prefetch/refresh/build prerender would each register a reader). No address, agent, referrer or identifier stored; repeated calls from the same session suppressed via `sessionStorage` on the reader's device. Before the migration, the missing table returns `P2021` and the panel says the counter has not started instead of breaking `/admin/posts`. Migration `prisma/migrations/20261216120000_add_post_views`. Aggregation, date bucketing/formatting live in `post-analytics.ts` (`post-analytics.test.ts`): gap-filled day series, month/year rollover, `formatCount` boundaries, prose word counting, peak day.
### 17.7 Post editor, the MDX studio
`/admin/posts/new` and `/admin/posts/[id]/edit` share one client island (`post-form.tsx`), an 8/4 studio over `react-hook-form` + `postSchema` + `savePost`. Header: back link, title ("New post"/"Edit post" or starter note), one-line rule, Cancel/Save top right; the pair repeats under the right rail. One submit path; every button disabled while pending. Step strip: three section labels (Post Identity, Metadata & Tags, MDX Content) and live `N/3 required` meter over title, description, source; labels gain weight as sections fill; orientation strip, not a wizard — every field is on the same page. Identity card: title writes slug until slug is edited; slug input has static `/blog/` prefix; description shows 160-character counter, `maxLength` cap and `aria-hidden` progress bar (count is accessible value). Source card: Write / Split Preview pressed-button group; `+ DataTable` / `+ BarChart` / `+ LineChart` insert pills placing a valid skeleton at the caret; live word/read-time readout from `proseWordCount` and the 200 wpm estimate; counter reuses public blog's `countProseWords` so editor, admin panel and published post agree. Split preview: `previewBlocks()` parses headings, paragraphs, flat lists, quotes, fences and the three components; `previewComponent()` reads each component's own literal props and draws it with the real blog component; snippets with variables, calls, spreads or template strings render a labelled placeholder instead of guessed data; parser never evaluates JSX. Publishing card: `role="switch"` button bound to `published` with expanded hit area, native date input, tag chip input backed by comma-separated field (Enter/comma adds, Backspace removes last, chip button removes one). Live blog card preview reads title, `/blog/<slug>`, description, tags from form state; empty fields show "Untitled post" and blog-index summary copy; preview of the card, not a stored record. No new dependency; right rail not sticky because three cards exceed a 900px viewport and pinning would hide bottom actions. Helpers in `post-editor.ts` and `component-preview.ts` (`post-editor.test.ts`, `component-preview.test.ts`).
### 17.8 Testimonials workspace
`/admin/testimonials` rebuilt from owner-supplied Stitch screen "Admin Testimonials" (`9c9b828f0c7d4ddfb82af27c1e43e7cb`) as client island `testimonials-workspace.tsx` over `getAdminTestimonials` and `saveTestimonial`, `deleteTestimonial`, `setTestimonialPublished`; no new dependency. Header: serif "Testimonials", hidden-until-consented line, "New testimonial" button to `/admin/testimonials/new`. Four KPI cards with real counts/bars: Total Testimonials, Published (published AND consented, the public rule), Pending Consent (rest; pill "Needs consent" when any row lacks consent, else "Drafts"), Public Page (Hidden with pulsing dot, or Live with `/testimonials` link once a row is public). Toolbar: All / Published / Pending Consent pressed-button filter pills with counts, search matching name or quote focusing on Ctrl/Cmd+K, Newest/Oldest/Name A-Z select. Empty state: dot-grid panel with "Empty State" / "Preview Sample" toggle, wireframe card or synthetic sample card, honest copy ("No testimonials yet", "Add one only when a real quote and consent exist.", "Add first testimonial"); search/filter/sort update the copy; sample card has no invented person, quote or company and is labelled as illustration (1.3.1 rank 2). With rows: cards show quote, Consent Verified or No consent yet pill, initials, state line, `role="switch"` publish toggle (consent still required to appear publicly), Edit, shared confirm Delete; dashed "New testimonial" card closes the grid; filtered-to-nothing offers Clear search and filters. Helpers in `src/lib/admin/testimonial-list.ts` (`testimonial-list.test.ts`). Mock header/footer omitted; mock's invented sample testimonial replaced.
### 17.9 Messages workspace
`/admin/messages` rebuilt from owner-supplied Stitch screen "Admin Messages" (`8eff523bbc624e2d8a1456652eb039bc`) as client island `messages-workspace.tsx` over `getAdminMessages`, `setMessageRead`, `deleteMessage` and new `sendMessageReply`; no new dependency. Header: serif "Messages", contact-form line, "Export CSV" button (real rows only, RFC 4180 escaping via `messagesToCsv`), "Compose / Test Form" link to `/contact`. Four KPI cards: Total Messages, Unread ("Needs reply"), Replied ("Archived" = `read: true`), Contact Form (Active when `CONTACT_EMAIL`, `CONTACT_FROM` and `RESEND_API_KEY` are all present, else "Needs setup") with `/contact` link. Toolbar: All / Unread / Replied filter pills with counts, search matching sender, email or subject (focuses on Ctrl/Cmd+K), Newest/Oldest select. Empty state: dot-grid panel with "Empty State" / "Preview Sample" toggle, "No messages yet" card with "Copy Contact Link" and "Preview Sample Inquiry", and illustration-only split-pane sample inbox with three synthetic `example.com` inquiries labelled sample data; its quick reply simulates a send, no email leaves the browser. With rows: split-pane inbox — message list left (initials, unread dot, sender, email, timestamp, subject), detail right (subject, sender line, Mark Replied / Mark Unread, shared confirm Delete) and Quick Reply textarea sending a real Resend email from `CONTACT_FROM` to the sender and archiving the message as replied. Email config stays server-side; missing variables return honest "Email is not configured yet." error. Helpers in `src/lib/admin/message-list.ts` (`message-list.test.ts`); reply body validated by `messageReplySchema` in `src/lib/schemas/admin.ts`. Mock header/footer omitted; invented senders, agencies and developer copy replaced with synthetic analyst-role sample inquiries (1.3.1 rank 2).

## 18. Status pages and states
### 18.1 404
Centred block, serif title "Page not found", one sentence, links to Home and Projects. Joke illustrations, bouncing, mascots and entrance animation allowed; keep copy clear. Public `not-found.tsx` renders a neutral block because the public layout owns the only `<main id="main">`; `global-not-found.tsx` covers routes outside the public layout (and keeps its own full title).
### 18.2 Error
Plain title "Something went wrong", short sentence, "Try again" button, link home. Never show stack traces or internal messages to visitors.
### 18.3 Loading
Skeleton rows in `--muted` today; shimmer, pulse, sweep or any loading animation allowed, reduced motion shows a still skeleton. Skeletons match final layout to avoid shift. (No `loading.tsx` files currently.)
### 18.4 Empty
One honest line and, where useful, a link to something with content (7.9).
### 18.5 Offline and slow
Static where possible so most pages need no extra requests. Do not add a service worker unless a later phase explicitly asks.

## 19. SEO, metadata and performance
### 19.1 Metadata
Every public page has a unique title and 120–160 character description from `PROFILE.md` facts; `createPageMetadata` in `src/lib/seo.ts` truncates at a word boundary. Title pattern `Page | Koushik C`; home title `Data Analyst | SQL, Excel & Python | Koushik C`. `metadataBase` and canonicals come from `src/lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000`; preview/localhost origins must never appear in production canonicals. Each page sets its own `openGraph`/`twitter` object (Next shallow-merges metadata); the shared helper always includes the 1200×630 `/opengraph-image` and `/twitter-image` routes. `sitemap.ts` includes the six static public pages, published projects and posts, adding `/testimonials` only after a consented quote is published. `robots.ts` allows the public site, disallows `/admin` and `/api`, blocks preview deployments. Home carries `Person` JSON-LD from `PROFILE.md` facts only. No email or phone in metadata/structured data. MDX `safeHref` rejects `mailto:` and `tel:`; only root-relative, hash and http(s) links render.
### 19.2 Performance targets

| Measure | Target |
|---|---|
| Lighthouse performance | 90+ on mobile |
| Lighthouse accessibility | 100 |
| Largest Contentful Paint | under 2.5s |
| Cumulative Layout Shift | under 0.1 |
| Interaction to Next Paint | under 200ms |
| JavaScript on home | as little as possible; Server Components by default |

Lighthouse is a manual run on the deployed URL and has not been run yet (see 21).
### 19.3 Performance rules
Fonts: limit weights/subsets, `display: swap`, self-hosted via `next/font`. Images: `next/image`, correct sizes, modern formats, lazy-load below the fold. Client components only where interaction/animation needs them: motion lives in small islands under `src/components/motion/`, home islands in `src/components/home/`, blog islands in `src/components/blog/` (`Reveal`/`RevealGroup`, `ReadingProgress`, `BarDrawIn`, `LineDrawIn`, `RouteFocus`, `ThemeColorSync`). Every new effect is its own island. Vercel Analytics is mounted on the public layout only. GSAP is not installed (removed in Phase 3 cleanup, 2026-12-25); no current page imports it. Do not ship unused shadcn components or unused icons. OG font asset is read once at module scope; it never ships to the browser. Cache Components is not enabled (AGENTS decision); do not add `cacheComponents`.

## 20. Content voice and copy rules
All copy comes from `PROFILE.md`; design never adds claims. First person, plain and confident ("I’m an MBA graduate in Business Analytics."). Say "entry-level" honestly; do not oversell or apologise. Lead with analyst identity — SQL, Excel, Python and business insight; the site shows technical skill; never present Koushik as a full-stack engineer. Sentence case for headings and buttons today; exclamation marks and superlatives allowed but age badly. Avoid unless literal: passionate, results-driven, dynamic, rockstar, guru, synergy, cutting-edge, world-class, seamless, leverage (verb), innovative. No invented numbers, motivations, clients, awards or testimonials. Contact is through the validated form; no phone number or email address on any page. Dates/numbers follow 3.5. Short sentences, one idea each, no stacked adjectives. Missing fact: write `TODO: ask Koushik` in development and ask; never fill with something plausible.
### 20.1 Words to prefer

| Prefer | Over |
|---|---|
| built | architected |
| used | leveraged |
| helped | spearheaded |
| learned | mastered |
| entry-level analyst | rising star |
| personal project | flagship product |

## 21. Open decisions and code differences log
Current open or unresolved items only; resolved history is summarised in 24. Resolve a row by syncing code and file, then delete it.

| Item | Status | Note |
|---|---|---|
| Resume PDF in repository | blocked | Ignored and untracked; a Git deploy will not include it. Needs a hosting decision (25.4, 8.5) |
| Lighthouse run | pending | Manual Chrome run on deployed URL not run; 19.2 targets unverified |
| Dark `--chart-4` | pending before charts ship | `--chart-1` vs `--chart-4` too close under protan/deutan (2.8); replace before any chart uses the default palette |
| Launch content gaps | current | No MDX post files in repo and `prisma/seed.ts` creates no Post rows; no consented testimonial yet so `/testimonials` stays unlinked/`noindex`; `CONTACT_FROM`/email env unverified; PWA manifest, Speed Insights, HSTS not built (see `docs/STATUS.md`) |
| `src/lib/projects.ts` | current, deferred | Still supplies shared projects intro/copy; public pages read DB rows. Legacy data cleanup deferred |
| Home card radius vs global radius | current | Home `BentoCard` uses `rounded-2xl` (10.8px, 25.2); global `--radius` is 6px |
| Home proof numbers scale | current | 32px base, 48px from `sm`, 56px from `xl` in code; 25.13 lists desktop/mobile shorthand — code is truth |

### 21.1 Recorded arbitrary values
Non-scale values currently in components, approved by eye (scale-aligned values such as `leading-[1.05]`, `leading-[1.15]`, `tracking-[-0.02em]`, `tracking-[-0.015em]` are the 3.2 type scale). Representative list; the 3.23 version in git history has the full table.
- **Type sizes:** `text-[0.6875rem]` (11px: mono labels/tags/chart labels/code language); `text-[0.625rem]` (10px: admin status badges, hero indices, practical band/current-post labels); `text-[0.8125rem]` (13px: captions, mobile sheet location, mobile code); `text-[0.8rem]` (small button); `text-[12px]` (line-chart ticks); `text-[11px]` (chart axis titles); `text-[0.75rem]` (pipeline stage names, record org lines); `text-[0.875rem]` (project summaries); `text-[0.9375rem]` (home summary/section intros below `sm`); `text-[1.125rem]` (hero target roles); `text-[2rem]` (article h2).
- **Tracking:** `tracking-[0.16em]` (section openers, header role label, hero eyebrow, code language); `tracking-[0.14em]` (facts ledger, skill labels, experience dates, project tags, chart labels); `tracking-[0.08em]` (sample-run label); `tracking-[0.12em]` (FileFlow spec chips).
- **Measure:** `max-w-[62ch]` (hero summary, intros, project summaries, experience bullets); `max-w-[58ch]` / `max-w-[54ch]` (hero/section intros; project summaries, contact line); `max-w-[52ch]` (hero Background value); `max-w-[30ch]` (project footer detail); `max-w-[24ch]` (hero statement); `max-w-[18ch]` (FileFlow notes); `max-w-[16ch]` (About cover h1).
- **Home/About scale:** `text-[clamp(3.4rem,8vw,7rem)]`, `text-[clamp(1.95rem,3.5vw,3rem)]`; About cover h1 `text-[36px] md:text-[44px] lg:text-[52px]`; hero proof numbers `text-[1.75rem]` below `sm`, `text-[2.75rem]` from `sm`, `text-[3rem]` from `lg`, `text-[3.5rem]` from `xl`; `min-[360px]:` toolkit value step-up.
- **Layout/dimensions:** `lg:h-[4.5rem]` (72px desktop header); `data-[side=right]:w-[85%]` (mobile sheet); `w-[calc(100%-2rem)]` (small-screen admin delete dialog); `min-w-[40rem]` (line chart scroll); `grid-cols-[3rem_1fr]` (bar y-axis); `grid-cols-[2rem_1fr]` (n8n pipeline); `grid-cols-[minmax(0,1fr)_auto]` (FileFlow sample row); `top-[18px]`, `left/right-[16.67%]` (n8n data-path rail/chevrons); `top-6`, `left/right-[25%]`, `top-[68px]` (FileFlow rails/handoff); `min-h-7` (28px toolkit chips); `top-32` (sticky status preview).
- **Radius/effects/misc:** `rounded-2xl` (10.8px home bento card); `rounded-[2px]` (inline code); `rounded-[min(var(--radius-md),10px)]` / `rounded-[min(var(--radius-md),12px)]` (xs/sm buttons); `duration-[250ms]` (sheet slide); `z-[100]` (skip link); `z-index: -10` + `data-site-background` (Grainient surface); Grainient DPR 1 (preset 1.25), 30fps, angle 112, mirrored presets; `--highlight` marker ink; `[--ring:var(--primary-foreground)]` (contact card); `top-[0.7em]` / `before:content-['']` (designed list bullet, also MDX lists); `supports-[backdrop-filter]` (admin header/nav only; public header is solid).
- **AnimatedContent reveals (home and whole portfolio):** `distance={16}` (16px rise), `duration={0.4}` (400ms) and `blur={6}` (6px start blur) on section blocks, archive cards, blog rows and case-study bands; the closing contact band uses `distance={16}`, `duration={0.4}`, `wipe="up"`; list staggers use `stagger={0.06}`; Record and the Toolkit grid/relay keep their own motion instead of a second wrapper.

## 22. Verification checklist

Old phase-by-phase checklists (Phases 3–10, Home 2.0) are complete and folded into 24. Use this gate for every new phase or substantial UI change:

- Run `npx tsc --noEmit`, `npm run lint`, `npm test` (Vitest) and `npm run build`; fix all errors.
- Check both themes and widths 375px, 768px and 1280px; also check 320px for overflow and 1920px for runaway stretching.
- Keyboard-only pass: logical tab order, visible focus, dialog/sheet focus containment and return, no traps outside dialogs.
- Reduced motion pass: every animation (CSS, Motion islands, Grainient, reveals, chart draw-in, reading progress, page fades) renders its final state immediately; server HTML is complete; content is in HTML before scripts.
- For substantial UI changes, follow the gates in `docs/UI-REFERENCES.md` section 7. If touching shadcn components or theme variables, run its section 8 shadcn setup audit (`components.json`, `cn()`, `globals.css` variables, dependencies).
- No new dependency without asking; no secrets, phone number, personal email, `mailto:` or `tel:` in the public repo or UI; no invented facts or metrics; synthetic/illustrative data labelled.
- Record new repeating arbitrary values in 21.1; describe the visual result in plain words at 375px and 1280px for the developer.
- Manual launch checks still pending: Lighthouse on the deployed URL (19.2), resume hosting (21), real published posts/testimonials and verified email env vars (`docs/STATUS.md`).

## 23. Prompt snippets for the agent

Reusable brief shapes (nothing overrides 1.3.1):

| Task | Brief shape |
|---|---|
| Design or redesign | Read `DESIGN.md` 1.3, 1.3.1, the relevant section and `PROFILE.md`. Plan first; build in this stack; keep facts verbatim; describe result at 375/1280; verify per 22 |
| New animation or motion change | Read 6.1–6.8 and 1.3.1 rank 3. Content stays in HTML; add reduced-motion final state; keep it a small client island; clean up on unmount |
| New page, section or component | Read 0.4, 2, 3 and the matching pattern section; reuse tokens and shared components; document repeating patterns in 21.1 |
| Content or copy change | Facts only from `PROFILE.md`; rank 1 privacy and rank 2 honesty; no invented numbers, clients, response times or testimonials |
| Stitch reference compare | Follow `docs/STITCH-WORKFLOW.md` and AGENTS: plan first, massive brief, review gate, owner chooses, log in `docs/STITCH-RUNS.md` with attach/verify; Stitch is reference only |
| Bug fix | Find the cause before changing code (systematic debugging); verify with the 22 gate |

## 24. History (dated decisions; not current constraints)

Earlier versions 1.0–3.23 were sequential; current rules live in 1–21 and 25. This table keeps irreversible decisions and the reason a reader might wonder "why is it like this?".

| Date | Version | Decision or change |
|---|---|---|
| 2026-11-23 | 1.0–2.0 | Design system and palette foundation: warm paper/navy/signal blue, measured contrast, serif/sans/mono scale, inner-page patterns, data presentation, forms, blog, admin, states, SEO, voice. |
| 2026-11-24 | 2.2–2.4 | Header/footer shell, availability line, Contact as single primary action; home hero action group and button scale (8.5); Vitest added. |
| 2026-11-25 | 2.5–2.7 | Contact form (Zod, Resend, Upstash, honeypot); Prisma 7.10.1 pinned + Neon (`@prisma/adapter-neon`); Auth.js GitHub allowlist, JWT, admin shell; MDX blog via `@mdx-js/mdx` 3.1.1 (no `next-mdx-remote`); charts, SQL/Python tokenizer; SEO/OG/sitemap/robots/Person JSON-LD; Motion reveal, reading progress, chart draw-in. Temporary sample MDX draft removed — no `.mdx` sample file exists and `prisma/seed.ts` creates no Post rows. |
| 2026-12-02 | 2.8–2.9 | Home 2.0 "working paper" board (section 25); `src/lib/identity.ts` replaced by `src/lib/home.ts`; GSAP home reveal retired; ink contact card becomes the only filled surface. |
| 2026-12-03 | 3.0–3.1 | Project cards rebuilt around a shared two-line meta band and figure plates (FileFlow two-phase flow/spec sheet; n8n data path/pipeline). |
| 2026-12-03 | 3.2–3.3 | Animation allowed site-wide: old motion limits retired, 6.5 becomes the allowed list, 6.6 keeps only hazards, budget raised to six (now 6.7). Then all visual restrictions removed: gradients, glass, neon, 3D, shadows, emoji, any type/colour allowed (now 1.3); only rank 1–3 remain. |
| 2026-12-04 | 3.4 | Rule priority established: privacy rank 1 (including secrets and real private data inside mockups), honesty rank 2, accessibility/motion safety rank 3 technical gates, every other UI/UX choice rank 4 free (now 1.3.1, not 3.4). |
| 2026-12-05 | 3.5 | Grainient WebGL page surface replaces CSS drifting highlights (2.9); palettes in `background-presets.ts`; 30fps/DPR 1.25; light `--success`/`--warning`/`--input` deepened for worst-stop contrast; `surface-sheen` tokens and `surface-drift` keyframes removed. |
| 2026-12-07 | 3.6–3.13 | Home cover rebuilt copy-led with lanyard as right-hand artifact, practical band, MarkerText highlighter, ruled target-role ledger; record-plate experiments 3.8–3.11 rejected/replaced; 3.12–3.13 tried free Stitch results and merged only after comparison; toolkit rebuilt as "The analyst stack" (25.9). |
| 2026-12-08 | 3.14–3.16 | At a glance merged from Stitch screens "Ink Poster on Paper" and "Instrument Plate R3" (project `9757286514949987213`); lanyard faces replaced by owner's Stitch card pair rebuilt script-free in `scripts/lanyard-faces/` and rendered to 1024×1440 PNGs (no mock controls). |
| 2026-12-10 | 3.17 | About 03 adopts owner Aura Skill education interactions with honesty corrections; contact page rebuild removes published email card and 24–48h claim; `/projects` filter-dock bento archive and FileFlow/n8n explanation pages built with synthetic/illustrative labels and invented metrics removed; inline SVG tool marks added. |
| 2026-12-15–17 | 3.18–3.23 | Admin adopted owner mockups: split sign-in, projects workspace, project editor, posts workspace, real `PostView` blog analytics + beacon, MDX studio post editor, testimonials workspace, messages workspace (real Resend reply), status studio. Mock-invented figures, badges and domains dropped (rank 2). |
| 2026-12-25 | cleanup | Phase 3 cleanup removed unused CSS tokens and dependencies (GSAP, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `prettier`) with no visual change. GSAP is not installed. |
| 2026-12-26 | 4.0 | Production-readiness Phases 4–8 complete (`docs/STATUS.md`); `DESIGN.md` condensed from 2,593 lines to this record. Stitch remains reference-only; Prisma 7.10.1 remains pinned; Cache Components is not enabled. |
| 2026-12-28 | 4.1 | Lanyard hanger redesigned with procedural Three.js, no new dependencies: locked D-carabiner (ribbed crown roller, dark saddle and swivel drum, D frame, ribbed screw-lock gate, quick-link eye) replaces the old clamp/eyelet. Static fallback mirrors the hanger; card faces and tag top unchanged; facts unchanged. |
| 2026-12-28 | 4.2 | Top ribbon clamp added above the D-carabiner: procedural Three.js folded sheet-metal ferrule (`lanyard/ribbon-clamp.ts`; crowned C-section sleeve with rolled top, press flutes, folded side cheeks, dome rivets on dark seat washers, hollow mouth) anchors the ribbon to the header rule. The ribbon is guided straight through the mouth and the clamp rocks slightly under load; reduced motion holds the still rest pose. The static SVG fallback and calibrated loading underlay mirror the clamp, and the underlay hands off after the first textured 3D frame. D-carabiner, card faces, stage heights, physics and layout are otherwise unchanged. |
| 2027-01-02 | 4.3 | Scroll-performance pass for all pages: shared scroll-activity signal pauses Grainient and the home lanyard while scrolling; Grainient DPR capped at 1 and pointer bounds cached; public header solid; experience cards lose backdrop blur; body gradients moved to a fixed `body::before` layer (no `background-attachment: fixed`); Lenis loads on mount with route-change resize/top reset and `stopInertiaOnNavigate`; AnimatedContent `blur={6}` reveals removed; MagicBento no longer re-measures on every scroll event; lanyard drawing-pixel cap lowered; software WebGL rasterizers (SwiftShader/llvmpipe) get a static Grainient frame and a still-frame lanyard (`src/lib/webgl-capability.ts`). No new dependencies. |

---

## 25. Home page, the working paper board

Status: built 2026-12-02 (Home 2.0), refined through 3.1, cover rebuilt 2026-12-07 (3.6), At a glance merged from two Stitch screens 2026-12-08 (3.14). This describes the current `/` board. Other pages may reuse the board; all of it is the current build, not a requirement.

### 25.1 The card board

Hairline cards separated by 1px `--border` and 16–24px space, with one filled `--primary` contact card at the end. Shadows, rings, gradients, glass, colour fills and other surface treatments are allowed on `/` and everywhere else (1.3).

### 25.2 Card primitive

`BentoCard` and `CardLabel` in `src/components/home/bento-card.tsx`. Surface `bg-card`, 1px `border-border`, `rounded-2xl` (10.8px at `--radius` 6px); any radius/shadow/ring/gradient/glass/fill allowed. Padding 20px at 375 / 24px at 768 / 28px at 1280 (`p-5 md:p-6 xl:p-7`). One level of nesting only: a card may hold rows, lists, a figure and chips, never another card. The card is a `div`; when whole-card linked it is an `a` with one accessible name and one focus ring, never containing another link or button. Cards stretch to their grid row; fixed heights allowed. Linked-card hover moves the border to `--muted-foreground` and the title to `--link` in 200ms (lift/scale/shadow/tilt allowed). `CardLabel` opens most cards: mono 11px uppercase left, optional two-digit index right, 1px rule beneath.

### 25.3 Board grid

One column below 768px, twelve columns from 768px. Hero: identity copy span 7, artifact span 5 from 768px; practical band span 12 beneath; proof ledger span 12 under that. Selected work: FileFlow 7, n8n 5, GitHub row 12 (at 768 the project pair splits the row and GitHub spans both). Record: experience 7, education 5 (split at 768). Toolkit 12; contact 12. Gap 32px in hero at 768, 48px at 1280; cards 16px/24px. Section rhythm `py-14 sm:py-16 lg:py-20`; hero `pt-5 sm:pt-7 lg:pt-9` and `pb-12`. Section opener `01 / Selected work` in the left margin (3 of 12 columns), heading/intro in columns 5–12, full-width 1px rule above. Numbers 01–04.

### 25.4 Identity copy

Copy-led hero, not a card; the lanyard is the object, the words carry the cover.

- **Header:** 1px rule under one wrapping row. Left: `Profile` mono 11px, 0.18em, `--foreground`, `--border` slash, `2026` in `--muted-foreground`. Status line and lamp at right from `sm`; below `sm` the lamp starts its own line. Lamp keeps the `--animate-signal` pulse, `motion-safe`, and the focus-revealed pause control (6px core in 12px ring; repeats 1.8s infinite, 250ms delay; tone maps to `--link` / `--success` / `--muted-foreground`).
- **h1:** name 52px up to 112px via `clamp(3.4rem, 8vw, 7rem)`, weight 600, line-height 0.88, tracking -0.04em; one line at every width tested from 320px.
- **Role line:** `Data Analyst` in 17px sans `--foreground`, then `SQL · Excel · Python` and `MBA, Business Analytics` in mono 11px uppercase `--muted-foreground`; parts separated by 1px `--border` rules that are `aria-hidden`; line wraps.
- **Statement:** serif 31px up to 48px via `clamp(1.95rem, 3.5vw, 3rem)`, capped at 24ch: `I turn raw data into clear business insight.` Closing phrase is italic and carries one hand-drawn highlighter stroke from `MarkerText`/`Mark` (`docs/snippets/text/marker-text.md`, rebuilt in `src/components/ui/marker-text.tsx`). Mark is `aria-hidden`; phrase stays real `<mark>` text; `--highlight` keeps ink warm in both themes; sentence stays one paragraph for AT.
- **Summary:** lines 19–24, 15px then 16px at `sm`, capped 58ch, `text-pretty`; two published sentences split at the sentence break: current role stays the lead, academic background sits in a ruled `Background` row (10px mono label, 15px value).
- **Target roles:** mono 10px 0.16em label, then three roles from line 12 as a ruled ledger: each row is a 10px `--link` index and 18px serif role; stacked with hairlines below `xl`, three divided cells from `xl` matching practical band and proof ledger. No pills or chips.
- **Actions:** `View projects` (primary, `lg`, full width below `sm`), `Contact` (outline, `lg`, full width below `sm`), then resume tertiary link only when `RESUME_URL` is set (8.5).
- **Artifact stage:** card hangs from the header rule in a 475px box from `lg` (410px phones, 440px `sm`, 465px `md`). Soft radial glow and 42px editorial grid behind it. From `sm`, `Object / 01 - ID` top-left and vertical `Personal identity system` top-right in mono 9px, both `aria-hidden`. Strap 0.5 long and still on phones, 0.42 with light breeze from `sm`; on a software WebGL rasterizer the lanyard reuses the single still-frame path (no simulation loop, no drag/flip), like reduced motion. The 3D card hangs from a locked D-carabiner (`lanyard/hanger.ts`: oval quick-link around the card ring, dark swivel drum, forged D frame, ribbed screw-lock gate with hinge barrel and latch nose, dark saddle with ribbed crown roller and flanged end caps that carry the ribbon). Above it, the ribbon's top end is held against the header rule by a folded sheet-metal clamp (`lanyard/ribbon-clamp.ts`): a crowned C-section sleeve with rolled top, two press flutes, folded side cheeks, dome rivets on dark seat washers and a hollow mouth the ribbon exits through. The clamp stays fixed to the rule, rocks a few degrees with the ribbon under load, and holds its rest pose under reduced motion. The static SVG fallback (`lanyard-stage.tsx`) draws the same clamp at calibrated breakpoint sizes; it renders before hydration and without WebGL, and also stays as a loading underlay beneath the canvas until the first textured 3D frame signals `onReady`. Card width, strap start, hanger silhouette and clamp layout are calibrated so hydration does not jump.
- **Card faces:** two rendered textures `public/lanyard/card-front.png` and `card-back.png`, both 1024×1440 from 440×618.75 artwork, the owner's Stitch ID-card pair rebuilt script-free in `scripts/lanyard-faces/` (`front.html`/`back.html`, re-render with `npm run lanyard:render`). Front: porcelain `#F8FAFC`, top bar/ID tags, arch mask over a 1:1 portrait frame with the owner's square photo, `Data Analyst / SQL / Python`, `Koushik C`, `Junior Analyst`, Karur, `AUG 2026 → PRESENT`. Back: deep navy `#070B14`, `OPEN TO ROLES`, summary line, three target roles, four tools, printed GitHub / LinkedIn / previous-portfolio URLs, relocation footer. Card geometry cuts the die-cut slot; artwork keeps the top margin clear. No face carries buttons, copy controls or its own flip: the 3D card owns the flip and both faces read as one object. Textures are canvases, so page fonts do not apply inside; Syne 800, Inter and IBM Plex Mono exist only in build-time face sources, not bundled at runtime. Raw portrait stays gitignored; only rendered PNGs ship.

### 25.5 Current post

The card under the lanyard is a record entry, not a second identity card. 1px rule above, then one wrapping row: `Currently` in mono 10px `--muted-foreground` with a 6px `--success` dot, full date range from `profile.ts` right-aligned mono 10px tabular. Role title serif 22px, organisation line 13px `--muted-foreground`. One quiet action `Full experience` with 16px `ArrowRight` nudging 2px on hover; target 44px high with global focus ring; arrow `aria-hidden`. The three duties and quality loop are not repeated here — they stay in Record (25.10) and `/experience`.

### 25.6 At a glance, the ink ledger

- **Four facts only**, each from one line: `5` stages (line 60); `30–100+` calls a day at Airtel Black (lines 46–48); `4` service lines (line 48); `7.64` MBA CGPA (line 67). Identity copy: `Junior Analyst at ObjectWays` (line 10), `MBA, Business Analytics`, `SQL · Excel · Python` (lines 27–28, 66–67).
- **Source:** owner's merge of two Stitch screens in project `9757286514949987213`: "Ink Poster on Paper" (`screens/cdc9e831983b42348ef6463bd55e2edf`) supplies the navy identity block; "Instrument Plate R3" (`screens/f205a07cd17e45e894fad4784361ede2`) supplies the dominant pipeline card over three instrument cards. Crafted render "Ink Poster × Instrument Plate R3 (Crafted)" (`screens/03655f105b6e490f980e81b72dbaa18e`) followed, attached at canvas (2962, 7742). No mock palette or site chrome copied: uses `--card`, `--border`, `--link`, `--record-1..4` plus two one-off surfaces.
- **Surfaces:** one record, not a white card. `.glance-plate` is `color-mix(in oklab, var(--card) 76%, transparent)` so Grainient shows faintly through; 1px `--border`, 18px radius, no shadow. Left block `.glance-ink` is `--navy-900` light / `--night-700` dark with fixed light text (`#fbf8f1` heading, `#ecedef` values, `#c9ced8` footer, `#d8dbe0` tag, `#a3a9b5` captions, `#c2d4ff` / `#9dbbff` accents). Dark matches the right side's slate so the halves read as one surface.
- **Grid/height:** `5fr / 8fr` from `lg`; below `lg` ink stacks above proof. Both halves share top and bottom edges. Height 328px at 1280, 576px at 768, 782px at 375 in the 1104px content column; no horizontal overflow at 320.
- **Left column:** `01 / At a glance` mono label in `#c2d4ff`, `Verified record` hairline tag, serif `The short version.` at `clamp(1.75rem, 2.8vw, 2.25rem)`, three ruled rows with mono `ROLE` / `DEGREE` / `STACK` captions, footer pinned bottom: `From the record` stamp with small `#9dbbff` target, then `Actual figures, not targets.` Employer row drops `· Karur (on-site)` to keep one line at 1024.
- **Right column:** flush `Verified metrics` / `04 facts` header (no tick rail), dominant pipeline card, row of three cards; two hairline registration crosses mark intersections of the three-card row.
- **Pipeline card:** only top-edge accent rule; `01 // Pipeline` left, `Search → Log` right, figure `5` beside its label, five-node track labelled with published stages `Search` / `Parse` / `Dedupe` / `Match` / `Log` (every dot carries its stage, no bare numerals). Track is `role="img"` labelled with stage list so AT reads the flow once. Card is ~twice the height of the cards below.
- **Three cards:** `02 // Volume`, `03 // Scope`, `04 // Academic`, divided by 1px `--border` rules. Each: index in cell accent, category in `--muted-foreground`, right-aligned annotation, 14px line icon, then a 20×2px accent rule beside the figure. Figures Source Serif 4 `clamp(1.5rem, 3.6vw, 2rem)`, weight 600, tabular; pipeline figure `clamp(2rem, 4.5vw, 2.75rem)`. Labels Inter 12–13px `--muted-foreground`. Annotations only restate the fact: `Search → Log`, `Daily`, `4 lines`, `2023–2025`.
- **Micro-diagrams** (all `aria-hidden`, illustration not charts): Pipeline — five evenly spaced nodes on a hairline, named endpoints, hollow middles. Volume — 6px accent band between two bound ticks with three hairline interior ticks. Scope — four equal segments in rising accent tints with `Postpaid / Prepaid / DTH / Wi-Fi` beneath at every width in 8px mono. Academic — 76.4% fill on a ticked baseline with 3px end marker; figure prints `7.64`, not `7.64 / 10` (no denominator in `PROFILE.md`; fill is a decorative proportion).
- **Accents:** existing `--record-1..4` channels — blue, brass, teal, graphite — colour index, short rule, icon and diagram. 8px index mixes 30% ink into its accent so brass clears 4.5:1; rules and diagrams stay raw (graphics need 3:1). Figure takes accent only on hover, so colour never carries meaning alone.
- **Detail layer:** 7% paper grain, very soft `--link` top light, registration crosses, ink block's hairline rows. No heavy shadow, pill button or fake dashboard chrome.
- **Motion:** `src/components/home/glance-motion.tsx` wraps the server-rendered plate; arms only when the plate starts fully below the fold and only after mount (above-fold, no-JS and failed hydration keep the finished plate). On entry plate rises 8px and fades, four cells stagger 60ms, accent rules and diagram bars draw, pipeline nodes fire, and a single 1.2s sheen crosses once. No loop, so WCAG 2.2.2 has nothing to pause; reduced motion skips arming and disarms a run in flight, sheen removed in CSS; all Motion controls/timers/observers cleaned up on unmount.
- **Accessibility:** section labelled by its h2; identity rows a `dl`, facts a `ul`; figures, labels, annotations real text; icons, diagrams and crosses `aria-hidden`; no interactive element, so no focus order to manage. Fixed light ink text clears 4.5:1 on `--navy-900`/`--navy-800`; both themes use existing token contrast; no horizontal overflow at 320px. No arrows, trend lines, invented charts or facts; a real chart from real data is allowed (25.14).

### 25.7 Project cards

One card per published featured project, one anchor to `/projects/<slug>`, `aria-labelledby` the project title; a card never links to a 404. Both cards share meta band, title, summary, figure plate, footer row and hover; FileFlow adds two-phase diagram + spec sheet, n8n adds data-path band + five-stage pipeline.

- **Meta band:** two-digit index in `--link` left; tools and `personal project` stacked right-aligned mono 11px uppercase `--muted-foreground`, 1px `--border` rule beneath. Both lines always reserved so side-by-side cards share title start and footer rule.
- **Title:** serif 30px, moves to `--link` on hover. **Summary:** from the published row.
- **Figure plate:** 1px `--border` top rule, caption row with `Fig. 01`/`Fig. 02` in `--link`, system label, stage count right, all mono 11px uppercase.
- **FileFlow flow:** two phase groups under the caption; from 1024px side by side with 1px divider and decorative `ChevronRight` handoff, below 1024px stacked with handoff hidden. Group header: 24px bordered square with two-digit phase index in `--link`, derived phase label (`Organize pass`, `Verify pass`) in mono 11px, 1px rule filling remaining width. Each group holds two stages from the ordered list: 48px bordered `--diagram` circle with 20px `--link` lucide icon, joined by 1px `--diagram` rail with one muted `ChevronRight`. Stage number 11px mono `--link`; name 13px; derived note 11px muted capped 18ch. Rail, chevrons, icons `aria-hidden`; each ordered list labelled by its visible phase header. Stage names verbatim lines 60–61; notes restate the summary, no new claim (approved 2026-12-02).
- **FileFlow spec sheet:** `Specification` label, four ruled rows: 16px `--link` lucide icon, 11px mono label, 1px leader rule, value right-aligned 13px. Rows restate mechanics: Sort / Type + date, Duplicates / SHA-256, Metadata / EXIF, Output / Log + report. Grows to absorb spare height so footer stays pinned.
- **n8n data path:** `Data path` label with `03 nodes` above one `<ol aria-label="Data path">` of three flow-order items: 36px `--diagram` circle with 16px `--link` lucide icon, 12px `--foreground` value, derived role (`Source`, `Model`, `Output`) mono 11px uppercase below. 1px `--diagram` rail joins node centres; one muted `ChevronRight` between pairs, `aria-hidden`. Values `LinkedIn`, `Ollama`, `Google Sheets`; icons `Briefcase`, `Cpu`, `FileSpreadsheet`; restates published source/model/destination. Approved 2026-12-03.
- **n8n pipeline:** `The pipeline` label naming the list, vertical ordered list under a 1px rule. Each stage: 32px `--diagram` circle with 16px `--link` lucide icon, 1px `--diagram` connector to the next (none after last). Two-digit 11px mono `--link` number and 13px stage name on node centre line. Stage names verbatim lines 60–61; no per-stage notes.
- **Footer row** pinned bottom: `detail` line (`Error handling · automated log and report`, `Prompt engineering · code-level filtering`), `Read case study` with arrow.
- No invented metrics, results or client language; real metrics, results, charts and screenshots allowed.

### 25.8 GitHub row

Slim 12-column card: label `More on GitHub`, line `Additional Python practice projects` (line 63), handle from line 14 with `ArrowUpRight`, `rel="noopener noreferrer"`, `sr-only` new-tab note and 44px target.

### 25.9 Toolkit section ("The analyst stack")

Built 2026-12-07 as a lab instrument panel; core tools rebuilt 2026-12-28 as a React Bits MagicBento grid over the workflow + full-inventory cards, closing on one quiet link. 12-column ledger grid; every word from lines 27–33. Opener `02 / Toolkit`, heading `The analyst stack`, intro line.

- **Core tools — MagicBento grid** (`toolkit-bento.tsx` wrapping `src/components/home/magic-bento/magic-bento.tsx` + `.css`, full width): SQL (`Query`, `databases & querying`), Excel (`Spreadsheets`, `advanced`), Python (`Programming`, `scripting, automation, file handling`), PostgreSQL (`Database`, `databases & querying`), published order. React Bits MagicBento look and motion kept intact: glass card surface, border glow + pointer spotlight, canvas stars, spring tilt + magnetism, click ripple, staggered intro. Grid 4 columns when the container cell is ≥ 180px, else 2 when a pair is ≥ 200px, else 1 (home: 4 at 1280, 2 at 768, 1 at 375); `rowHeight` 260, gap 12, radius 20. `.toolkit-bento` CSS media fallback (452px/820px) matches the 4/2/1 thresholds before JS measures, so SSR/no-JS layout is identical and CLS stays 0.
- **Scenes (illustration only, honesty rank 2):** each card reuses MagicBento's own scene classes and keyframes — SQL decorative line chart (`Query / databases`), Excel decorative bars (`Advanced / spreadsheets`, library heights, no axis or values), Python three-step flow (`Clean`, `Automate`, `Report` from the published workflow and FileFlow stages, ordinals `01–03`), PostgreSQL hub with the stack's icons. No metrics, currency, percentages, names or dates; caption below the grid reads `Illustrative artwork · not live data`. Header icons are lucide `Search`, `Table2`, `Terminal`, `Database`; all scenes sit inside the `aria-hidden` visual wrapper.
- **Theme:** follows `next-themes` through `.magic-bento` (light) and `.dark .magic-bento` (dark) token overrides built from `--card`, `--foreground`, `--muted-foreground`, `--border`, `--muted`, `--ring`, `--link`; accent light `29, 78, 216` / dark `157, 187, 255`. `--mb-muted` is `var(--muted-foreground)` — AA contrast (6.86:1 light, 7.51:1 dark measured). No `theme` prop; an optional `glowColor` still overrides accent rgb + ink.
- **Motion and accessibility:** cards are plain non-interactive `<div>`s (no `href`/`onClick`, no `role=button`/`tabIndex`). Server/no-JS HTML has no `data-intro`/`data-motion`, so every cell is visible and readable before JS; the layout effect adds them and arms the intro only when the grid starts below the fold. `prefers-reduced-motion: reduce` (or `disableAnimations`) renders the final state, registers no pointer listeners and keeps the rAF loop frozen. Cached card rects invalidate on pointer entry and on cell transform/opacity `transitionend` so the spotlight hotspot tracks settled cards. `@media (forced-colors: active)` adds a `CanvasText` focus-visible outline.
- **Retired:** `core-tool-card.tsx`, `tool-visual.tsx` and the `.tool-card` rules in `globals.css` are superseded by the MagicBento build and remain in place unused.
- **Workflow card** (span 5, `workflow-panel.tsx`): `04 steps` label, a React Bits AgentRelay rewrite (`src/components/motion/agent-relay/agent-relay.tsx` + `.css`) showing raw data as a source hub wired to the four workflow stages as a WAI-ARIA radio group (`Workflow stages` group label, visible `Raw data` hub label, `role=status` live region): Query (`SQL · PostgreSQL`), Clean (`Excel · Google Sheets · Python`), Automate (`Python · n8n`), Explain (`Excel · MS PowerPoint · Canva`). Pairing is a design grouping of the published inventory, not a new claim. The selected stage tints its wire and option with the matching record channel; theme tokens bridge through `.agent-relay` (`--card`, `--foreground`, `--muted-foreground`, `--muted`, `--border`, `--ring`, `--record-*`), no upstream `light-dark()` literals. Caption labels the signal as an illustration: `Illustration only: the signal cycles through the steps on its own or marks the step you pick. Real analysis usually passes through several of these steps.` Layout stacks the hub above a full-width list under a 380px container (tasks wrap, never truncate) and is horizontal above. Keyboard: roving tabindex, arrows/Home/End select and move focus, 2px `--ring` focus outline, 44px+ targets. Auto-play (opt-in `autoPlay`, 2800ms per stage) advances Query → Clean → Automate → Explain while the card is visible, with a visible `Pause animation` / `Play animation` control (hidden under reduced motion); it pauses on pointer hover, keyboard focus inside the radio group (clearing when focus moves to the control), offscreen, hidden tab, or reduced motion, and any stage pick stops the cycle until Play. Auto-play changes do not write to the polite status region; only user picks announce `<Name> selected.`. Motion: the pulse, hub spin and arrival animate on user picks and auto-play steps, skip offscreen starts, cancel on leaving the viewport, hidden tab or a live reduced-motion change, and clean up observers/listeners/animations; `prefers-reduced-motion: reduce` turns off all relay transitions/animations and auto-play so the final state is immediate.
- **Full inventory card** (span 7): `05 groups` label, then Data and spreadsheets, Analytics and automation, Languages (Databases/querying and Programming represented by core cards and filtered out). Each group: ruled heading with 28px icon tile, mono count, icon-led divided list; qualifiers verbatim (`Excel advanced`, `English professional working`, `Tamil native`). Hairline separates a two-column footer of Tools (MS Word, MS PowerPoint, Canva) and Working style (soft skills from line 32), each a bordered non-interactive mono chip with lucide icon.
- **Footer:** top hairline rule and quiet link `Full skills inventory` with `ArrowRight` to `/about#about-skills-heading`, 44px target. Headings h2 (section) → h3 (core cards, Workflow, Full inventory) → h4 (inventory groups), each group labelled via `aria-labelledby`.

### 25.10 Record section

- **Experience card, span 7:** two roles (lines 36–50), newest first; dates in mono uppercase tabular numbers with en dashes, title, organisation, first two bullets, quiet link to `/experience`.
- **Education card, span 5:** two degrees and certification (lines 66–72) with MBA CGPA and `Marketing (secondary)` note, quiet link to `/about#about-education-heading`.
- Full text stays on `/experience` and `/about`.

### 25.11 Contact card

The build's only filled surface: `bg-primary text-primary-foreground`, transparent border, `[--ring:var(--primary-foreground)]` so the focus ring stays visible on the fill; other fills are allowed. Opener `04 / Contact` in `primary-foreground/70`; heading 30/36px; relocation line built from line 11. Actions: `Contact me` (primary-foreground button, `text-primary`), resume tertiary link when set, GitHub and LinkedIn as primary-foreground links with `ArrowUpRight`. Two columns from 1024px; stacked with a full-width button below. Never an email address, phone number or `mailto:` link. Shared with About as `ClosingCta` in `src/components/closing-cta.tsx`.

### 25.12 Motion

Animation allowed (1.3, 6.5): reveals, text effects, count-ups, looping ambient motion, parallax, tilt, section-scoped pinning; no scroll hijacking. Blocks already in viewport at mount are not armed; reduced motion and no-JS render the final state. Hover: border and title colour in 200ms, arrow nudges 2px in 150ms; lift/scale/tilt/shadow allowed. Up to six animations at once is comfortable; more is fine if the page still feels fast. Home uses `Reveal` (no GSAP), `glance-motion` and `record-motion` islands; all clean up on unmount.

### 25.13 Type steps used on `/`

| Element | Desktop | Mobile | Family |
|---|---|---|---|
| h1 name | 112px max (8vw) | 52px | serif |
| Statement | 48px max (3.5vw) | 31px | serif |
| Cover line | 17px sans + 11px mono | 17px / 11px | sans + mono |
| Target role | 18px | 18px | serif, with 10px mono index |
| Section heading | 36px | 30px | serif |
| Project title | 30px | 30px | serif |
| Current post title | 22px | 22px | serif |
| Record title | 20px | 20px | serif |
| Proof number | 56px | 32px (48px from `sm`, 56px from `xl`) | serif, tabular |
| Proof fact label | 13px | 13px | sans |
| Proof index, category, rail label | 10–11px | 10–11px | mono uppercase |
| Practical band label / value | 10px / 15px | 10px / 15px | mono uppercase / sans |
| Project spec label, phase label, stage number, path role | 11px | 11px | mono uppercase / tabular |
| Project spec value, stage name | 13px | 13px | sans |
| Project path value | 12px | 12px | sans |
| Card label | 11px | 11px | mono uppercase |
| Diagram note | 11px | 11px | sans |

Where this table and home code differ, code is truth; arbitrary values in 21.1.

### 25.14 Content rules for the home page

- A chart only when data is a real series; `PROFILE.md` numbers are single values, so the build draws none. A fake dashboard is never allowed (1.3.1 rank 2); a real chart from real data is allowed (1.3).
- No hard-coded project count; cards render from published rows (`getFeaturedProjects()`).
- No terminal costume, invented metrics or effect pretending to be real analysis.
- No testimonials, logos, client names or invented metrics.
- No more than one primary action per section; the header action is chrome and does not count.
- No blog section while no post is published.
- No email address, phone number or `mailto:` link.

### 25.15 Components and content sources

Home components under `src/components/home/`: `home-board`, `hero-copy`, `hero-ledger`, `glance-motion`, `hero-meta`, `lanyard-stage` (with `lanyard/lanyard`, `lanyard/hanger`, `lanyard/ribbon-clamp`), `status-lamp`, `resume-action`, `section-opener`, `selected-work`, `project-card`, `fileflow-card`, `project-card-header`, `project-figure`, `more-on-github`, `toolkit-section`, `core-tool-card`, `tool-visual`, `inventory-panel`, `workflow-panel`, `record-section`, `record-motion`, `bento-card`. Shared: `marker-text` and `button` in `src/components/ui/`, `Reveal`/`RevealGroup` in `src/components/motion/reveal.tsx`, `AnimatedContent` in `src/components/motion/animated-content.tsx` (shared reveal budget in `src/components/motion/reveal-budget.ts`; used across home, About, Projects, case studies, Blog index and Experience), and `ClosingCta` in `src/components/closing-cta.tsx` (ink contact band shared with About). `identity-card`, `current-card`, `quality-loop` and `proof-ledger` are retired Home 2.0 components no longer imported by `/`. `pipeline` and `contact-section` are not files: project flows live inside card figures, and `ClosingCta` renders the contact band.

`src/lib/home.ts` holds home copy and imports facts from `site.ts`, `profile.ts` and `skills.ts` so the page cannot drift from inner pages. Project cards read published DB rows via `getFeaturedProjects()`; `homeProjectConfigs` adds stage/config copy (pipeline stages, n8n data path, FileFlow phases/spec labels) and card framing. Shared projects intro comes from `src/lib/projects.ts` (currently live; see 21). Derived strings approved 2026-12-02: eyebrow, statement, three current duties, quality loop, project stage notes, relocation line. Everything else is verbatim from `PROFILE.md`.

---

End of file.

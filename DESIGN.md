# Design System: Koushik C Portfolio

Source of truth for every phase of the build. If this file and the code disagree, the code is what
ships — update this file to match. Prefer tokens for anything reused, but a one-off colour, font,
radius, spacing or motion value is allowed. Record new patterns in section 21.1 when they repeat.

Version: 3.23
Status: Phase 11 built. Versions 3.16–3.23 cover the lanyard face artwork, About 03, the admin workspaces and editors, post analytics and the admin status studio; see 24. Phase 3 cleanup (2026-12-25) removed unused CSS tokens and dependencies with no visual change; GSAP is not installed. Home 3.1 rebuilds both project cards around a shared meta band and figure plate. 3.2 allowed animation site-wide. 3.3 removed every visual restriction. 3.4 ranks what is left: privacy is rank 1, honesty rank 2, accessibility and motion safety rank 3 as technical gates, and every UI/UX choice is free (rank 4). 3.5 replaces the CSS ambient background with a theme-aware Grainient WebGL surface. 3.6 rebuilds the home hero as a copy-led cover with the lanyard as a right-hand artifact, a 3-cell practical band and a flat serif proof ledger. 3.7 sharpens the hero copy: a hand-drawn highlighter on the statement, a split summary with a Background row, and target roles as a ruled ledger. 3.8 turns the proof ledger into a live record plate: four colour-keyed channels, bespoke diagrams, a plotting grid and six reduced-motion-safe loops. 3.9 audits the plate's colour: dedicated OKLCH `--record-*` channels with fixed hue identity across themes, brass instead of muddy ochre, stone instead of invisible navy and no lavender, 1px rules and an honest four-quarter ring. Each channel also gets its own graphic form and motion: a chain that fires, a gauge that sweeps, a ring that orbits and a ruler that draws. 3.10–3.11 explored fixed dark consoles and a compact strip, both rejected; 3.12 is the free Stitch at-a-glance strip, built from two screens that were given only the canvas, background and facts. 3.13 rebuilds the projects index as a filter-dock bento archive with three sample panels. 3.14 rebuilds the FileFlow project page as the owner's explanation layout: hero and four spec tiles, a before/after flow, a five-step inspector with a labelled code sketch, reliability and module cards, and a next-project strip. 3.15 rebuilds the n8n project page the same way: hero and spec tiles, an honest five-stage band, a node graph and payload inspector, a labelled scorer and sheet preview, three architecture notes, and a previous/next strip. Lighthouse is a manual launch check.
Owner: Koushik C. Edit this file by hand in VS Code and save it as UTF-8.

---

## 0. How to use this file

### 0.1 For the developer (Koushik)

- Read section 1 and section 2 before judging any design the agent produces.
- When a design looks wrong, describe what feels off. There is no visual rule to quote any more;
  the only fixed points are the ranked rules in 1.3.1: privacy (rank 1), honesty (rank 2), then
  accessibility and motion safety (rank 3).
- When you want a visual change, ask for it. This file follows the code; update it when a pattern
  settles.
- Commit this file together with the code that implements it.

### 0.2 For the coding agent

- The agent decides what the change needs. Plan the task, then read, load or research whatever it
  judges useful: this file, `AGENTS.md`, `PROFILE.md` for copy, `docs/UI-REFERENCES.md` for the
  pattern map, a design skill, a reference site or a snippet. There is no required reading list,
  no required skill list and no site sweep.
- This file describes the current build and the ranked rules in 1.3.1. It is not a style ban list.
  Use any token, size, colour, font, pattern or component that makes the page better.
- When the agent loads a design skill and it suggests something, use it if it improves the page.
  There is no taste conflict to resolve any more: only the ranked rules in 1.3.1 can stop a
  request, and rank 4 never does.
- Follow the facts in `PROFILE.md` and the ranked rules in 1.3.1 whoever reads what; everything
  else is the agent's judgment.
- When you add a pattern that will repeat, record it in section 21.1. One-off choices need no
  entry.
- The developer cannot see screenshots. After building anything visual, describe the result
  in plain words at 375px and 1280px so it can be compared with the browser.

### 0.3 File map

| File | Role |
|---|---|
| `AGENTS.md` | Project rules, stack, workflow, phases |
| `PROFILE.md` | Facts and content. The only source for copy |
| `DESIGN.md` | This file. Visual and interaction rules |
| `docs/UI-REFERENCES.md` | UI/UX pattern map, skills, gates and shadcn audit |
| `src/app/globals.css` | Raw color values and semantic tokens |
| `src/lib/site.ts` | Site name, role, navigation, social links |
| `src/lib/fonts.ts` | Font definitions |
| `src/components/ui/` | shadcn components, aligned to these tokens |

### 0.4 Order of authority

1. Privacy in DESIGN.md 1.3.1 (rank 1): above every other rule and every design choice
2. Honesty in DESIGN.md 1.3.1 (rank 2) and the facts in `PROFILE.md`
3. Accessibility and motion safety in DESIGN.md 1.3.1 (rank 3, technical gates)
4. Workflow, stack and package rules in `AGENTS.md`
5. Design skills and their suggestions
6. Library defaults (shadcn, Tailwind)
7. The current build described in this file (a record, not a constraint)

---

## 1. Direction

**Quiet editorial, Swiss-minimal** in the current build: warm paper, near-black ink, deep navy,
one signal blue, hairline rules, generous whitespace and a serif, sans and mono type system. It
reads like a well-made business report. Any other direction is allowed if it serves the content.

### 1.1 Audience

- Recruiters and hiring managers for entry-level Data Analyst, Business Analyst and MIS
  Analyst roles.
- They skim. They often read on a laptop in a bright office or on a phone between calls.
- They look for four things in the first ten seconds: who this is, what role they want,
  where they are based, and whether there is proof of skill.
- Success is "this person is careful, credible and technically literate". It is not "this
  person is a designer".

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

Everything visual is allowed. There are no aesthetic restrictions left on this site:

- Gradients, including gradient text and gradient borders — allowed
- Glassmorphism, frosted panels, translucent cards — allowed
- Neon, glow, colored shadows, colored borders — allowed
- 3D scenes, tilt, parallax, floating objects — allowed
- Giant decorative type, outline type, display type — allowed
- Colored section backgrounds, full-bleed color, dark sections — allowed
- Card grids with drop shadows, lift, rings, gradients — allowed
- Emoji as icons or bullets — allowed
- Charts, dashboards and data graphics — allowed, including decorative ones
- Any number of fonts, weights, accents, radii and rules — allowed
- Any animation, including looping, autoplaying, text animation and scroll effects — allowed
- Any layout, any density, any spacing scale — allowed

The sections below describe how the site is built **today**. They are a starting point and a record,
not law. Where a section says "never" or "do not", read it as "the current build does not do this" —
not as a ban. Override it freely when the design is better for it.

#### 1.3.1 Rule priority (3.4, 2026-12-04)

Only the rules below survive, and they are ranked. When two collide, the lower number wins. There
is no fifth rule, and no taste rule anywhere in this file, in a skill or on a reference site can
outrank rank 4.

1. **Privacy — rank 1, top priority.** This outranks design, performance, convenience and every
   other instruction.
   - The public repo never contains a phone number, a personal email, a home address or any other
     private contact detail. Contact email comes from `CONTACT_EMAIL`.
   - No secrets of any kind: no API keys, tokens, passwords or credentials in code, comments,
     screenshots, mock data or committed files. Environment variables only. Never commit `.env`.
   - No real private data in the UI. Screenshots, dashboards, chat mockups, tables and sample rows
     must not show real names, emails, phone numbers, addresses, account numbers, customer records
     or anything a person could be identified by. Use synthetic, anonymised or visibly fake data
     and label it as such.
   - If an idea needs private data to look good, replace the data. This rule never weakens.

2. **Honesty — rank 2, maintained.**
   - Facts come from `PROFILE.md`. Do not invent metrics, employers, dates, testimonials, clients,
     credentials or results. A missing fact is a TODO, not a guess.
   - Decorative charts, dashboards and illustrations are labelled as illustration, never passed off
     as real analysis.
   - The positioning stays honest: entry-level Data Analyst, not a full-stack engineer and not a
     senior hire.

3. **Accessibility and motion safety — rank 3, technical gates, not taste.**
   - Visible focus (any visible treatment at 3:1), full keyboard operation, no focus traps outside
     dialogs, meaningful alt text and WCAG 2.2 AA contrast in both themes.
   - Every animation has a `prefers-reduced-motion: reduce` path that renders the final state
     immediately.
   - Content is in the HTML and readable before scripts run; text is never hidden until an animation
     fires.
   - No scroll-jacking, but CSS `sticky` and section-scoped pinning are allowed when native scroll,
     keyboard and reduced motion still work (6.8).
   - No page transition that blocks navigation, no animation of layout properties that causes
     layout shift (CLS under 0.1), and no animation that delays or intercepts interaction.
   - A custom cursor is allowed on fine-pointer devices as an enhancement; it must not hide the
     pointer, and it is off under reduced motion and on touch.
   - Every timeline, observer and timeout is cleaned up on unmount.
   - These gates can veto a technical implementation. They can never veto a colour, font, layout,
     style or effect choice.

4. **Everything else — rank 4, free.**
   - Any colour, font, gradient, gradient text, glass, neon, glow, 3D, shadow, emoji, icon set,
     radius, density, layout, grid, chart, image treatment, animation, interaction, page structure
     or copy length is allowed.
   - Nothing may reject an idea for being "too much", "too decorative", "off-brand", "generic" or
     "not the current build". The current build is a record, not a constraint.

If a request conflicts with rank 1 or 2, name the rank and ask before building. If it conflicts
with rank 3, name the gate and offer the compliant version. Rank 4 never blocks a request.

### 1.4 Design principles

Principles, not rules. Break any of them when the result is better.

1. **Content first.** The page exists to carry facts from `PROFILE.md`. Design serves those facts.
2. **Structure over decoration** is one good default. Decoration is allowed when it earns its place.
3. **One spine** keeps a long page easy to scan. Multi-column layouts are fine where they help.
4. **Restraint is one option.** Any number of accents, families, radii and weights is allowed, as long
   as the result feels deliberate.
5. **Readable before beautiful.** Check contrast, size and line length before shipping.
6. **Honest by default.** Copy states what is true. Placeholders are marked as placeholders.
7. **Works without motion.** Every page should still be complete with animation off, even if the
   animated version is the one you prefer.
8. **Both themes are first-class.** Check light and dark before a section ships.

### 1.5 Reference feel (in words)

Think of a printed annual report: a quiet cover, numbered sections, ruled tables, a serif for
headings and a plain sans for reading. Think of a data tool's documentation: small mono labels,
tabular numbers, exact alignment. An agency landing page is allowed too if it suits the content.

---

## 2. Color

Guidance only since 3.3 (1.3): any colour is allowed. The tokens below are how the current build is
wired, and reusing them keeps both themes consistent.

All raw values live in `src/app/globals.css` as primitives (`--paper-*`, `--ink-*`,
`--navy-*`, `--blue-*`, `--night-*`, `--slate-*`, `--red-*`, `--teal-*`, `--ochre-*`,
`--violet-*`, `--gray-*`). The current build consumes the semantic tokens below through Tailwind
utilities such as `bg-background`, `text-muted-foreground`, `border-border`, `text-link` and
`ring-ring`. Direct colours are allowed too.

### 2.1 Light theme (`:root`)

| Token | Hex | Used for |
|---|---|---|
| `--background` | `#F4F0E6` | page paper |
| `--foreground` | `#17191E` | primary text |
| `--card` | `#FFFFFF` | raised surfaces |
| `--card-foreground` | `#17191E` | text on cards |
| `--popover` | `#FFFFFF` | menus, sheets |
| `--popover-foreground` | `#17191E` | text in overlays |
| `--primary` | `#13213C` | solid buttons, strong brand surfaces |
| `--primary-hover` | `#1B2E52` | solid button hover |
| `--primary-foreground` | `#FAFAF7` | text on primary |
| `--secondary` | `#EDECE6` | secondary buttons, quiet fills |
| `--secondary-foreground` | `#17191E` | text on secondary |
| `--muted` | `#F0EFE9` | hover fills, quiet blocks |
| `--muted-foreground` | `#565A63` | secondary text |
| `--accent` | `#E7EBF3` | selected and hover accent fill |
| `--accent-foreground` | `#13213C` | text on accent |
| `--destructive` | `#B42318` | errors only |
| `--border` | `#E2E0D8` | hairlines |
| `--diagram` | `#E2E0D8` | quality-loop nodes and connectors |
| `--input` | `#817B6F` | input borders |
| `--ring` | `#1D4ED8` | focus ring |
| `--link` | `#1D4ED8` | inline links |
| `--link-hover` | `#163FA8` | link hover |
| `--overlay` | `rgb(13 16 22 / 0.35)` | sheet and dialog scrim |
| `--chart-1` | `#13213C` | data series 1 |
| `--chart-2` | `#1D4ED8` | data series 2 |
| `--chart-3` | `#0E7490` | data series 3 |
| `--chart-4` | `#A16207` | data series 4 |
| `--chart-5` | `#6B7280` | data series 5 |

### 2.2 Dark theme (`.dark`)

| Token | Hex | Used for |
|---|---|---|
| `--background` | `#070A12` | page night surface |
| `--foreground` | `#ECEDEF` | primary text |
| `--card` | `#12161E` | raised surfaces |
| `--card-foreground` | `#ECEDEF` | text on cards |
| `--popover` | `#12161E` | menus, sheets |
| `--popover-foreground` | `#ECEDEF` | text in overlays |
| `--primary` | `#ECEDEF` | solid buttons, strong brand surfaces |
| `--primary-hover` | `#D8DBE0` | solid button hover |
| `--primary-foreground` | `#0D1016` | text on primary |
| `--secondary` | `#1A1F29` | secondary buttons, quiet fills |
| `--secondary-foreground` | `#ECEDEF` | text on secondary |
| `--muted` | `#171C25` | hover fills, quiet blocks |
| `--muted-foreground` | `#A3A9B5` | secondary text |
| `--accent` | `#1B2230` | selected and hover accent fill |
| `--accent-foreground` | `#ECEDEF` | text on accent |
| `--destructive` | `#F97066` | errors only |
| `--border` | `#242A35` | hairlines |
| `--diagram` | `#5F6B7C` | quality-loop nodes and connectors |
| `--input` | `#5F6B7C` | input borders |
| `--ring` | `#9DBBFF` | focus ring |
| `--link` | `#9DBBFF` | inline links |
| `--link-hover` | `#C2D4FF` | link hover |
| `--overlay` | `rgb(0 0 0 / 0.6)` | sheet and dialog scrim |
| `--chart-1` | `#9DBBFF` | data series 1 |
| `--chart-2` | `#5EEAD4` | data series 2 |
| `--chart-3` | `#F5C97B` | data series 3 |
| `--chart-4` | `#A78BFA` | data series 4 |
| `--chart-5` | `#94A3B8` | data series 5 |

### 2.3 Status tokens

Added to `globals.css` in Phase 5: primitives `--success` and `--warning` in both themes plus
the semantic tokens `--color-success` and `--color-warning`. Used by the `/contact` form and
the admin area in Phase 7.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--success` | `#0C6B80` | `#5EEAD4` | confirmation text and icons |
| `--warning` | `#8F5505` | `#F5C97B` | caution text and icons |

Dark reuses the teal and ochre light values (`--teal-300`, `--ochre-300`). Light uses the
deeper `--teal-800` / `--ochre-800` primitives so status text clears 4.5:1 on the light
Grainient surface as well as on paper; the chart series keep the original 700 values.
Success is teal and not green on purpose, so it stays inside the palette.

### 2.4 Contrast measurements

Ratios were calculated with the WCAG relative luminance formula. Targets: body text 4.5:1 or
higher, large text 3:1 or higher, interface boundaries 3:1 or higher.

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
| foreground on highlight band (42% `--ochre-300`, worst stop) | 12.64 | 4.60 | 4.5 | pass (large statement text; 3.0 minimum) |
| border on background | 1.16 | 1.37 | decorative | not for essential boundaries |

Notes:

- 3.5 re-measured every row against the current `#F4F0E6` / `#070A12` page. Light
  `--success`, `--warning` and `--input` were deepened so they also clear their targets on
  the Grainient surface's worst stop (2.9); the chart series keep the original 700 values.
- The earlier version of this file said muted text on paper was 6.2:1. Against the current
  `#F4F0E6` page the measured value is 6.07:1. Use the table above.
- The hairline `--border` is decorative only. It separates sections but must never be the only
  thing that marks an input, a button or a focusable area. Inputs use `--input`.
- Re-measure after any hex change. Do not trust a ratio that is not in this table.

### 2.5 Color rules

Guidance only since 3.3 (1.3). The build uses tokens; new work may use any colour it needs.

1. Prefer semantic tokens so both themes keep working. A direct hex is allowed when the design calls
   for it — check it in light and dark before shipping.
2. Any colour may be used for any role. The current build uses accent blue for links and small
   emphasis, but that is a record of the build, not a rule.
3. Color should not carry meaning alone. Pair it with text, an icon or a pattern.
4. Check both themes before a section ships. A section is not done until both look right.
5. `--destructive` may be used wherever red is wanted; the error semantics are a convention, not a ban.
6. Chart colours may be any palette in any order.
7. A new colour is a valid solution. Add a token for it if it will be reused.

### 2.6 Surfaces and elevation

| Level | Light | Dark | Use |
|---|---|---|---|
| Page | `--background` | `--background` | default canvas |
| Raised | `--card` | `--card` | menus, sheets, rare callouts |
| Quiet fill | `--muted` | `--muted` | hover rows, table header fill |
| Selected | `--accent` | `--accent` | selected item, current filter |
| Overlay | `--popover` with `--overlay` scrim | same | sheet, dialog |

The current build sits mostly on the page level, using rules and space for separation. Raised
surfaces, fills, shadows and overlays are all allowed wherever they help the design.

### 2.7 Theme behavior

- Default is the system setting. A visitor can override it with the toggle.
- The choice persists through `next-themes`.
- No flash of the wrong theme on load. The provider sets the class before paint.
- Both themes use the same layout, spacing and type. Only color tokens change.
- `color-scheme` is set so native controls, scrollbars and form fields follow the theme.
- `theme-color` is tokenised: the `viewport` export renders media-scoped light/dark values from
  `src/lib/brand-colors.ts` for no-JS visitors, then `ThemeColorSync` reads the resolved
  `--background` token after mount and on every theme change. `brand-colors.ts` is the one
  documented mirror of the CSS tokens because Satori and the no-JS meta tag cannot read CSS
  custom properties; keep it in sync with `:root`.

### 2.8 Color rationale (evidence and limits)

Why this palette: a bright, low-saturation paper background, near-black ink, deep navy and a
single saturated blue used only in small areas. This follows research findings that brightness
and saturation affect emotion more than hue, that dark-on-light text reads better, that blue
schemes are rated most trustworthy on commercial sites, and that visitors judge visual appeal
within about 50 ms and credibility partly by looks.

Limits: the trust studies tested commercial sites, effects are modest, and meanings vary by
context and culture. Content and case studies matter more than color. Do not claim a color
"makes" visitors trust the site.

Rules from this research:

1. Accent blue is what the current build uses for links, focus rings and small emphasis. Any colour
   may be used for any role now.
2. Navy is used for buttons and brand surfaces today. Full-width backgrounds are allowed.
3. Any background colour is allowed, including pure black.
4. Any colour may be a brand or accent colour.
5. Avoid relying on red versus green alone; pair status colour with an icon or text. This is an
   accessibility check, not a palette rule.
6. Check chart colours under protan, deutan and tritan simulation. Known issue: dark `--chart-1` and
   `--chart-4` are too close under protan and deutan vision, so replace `--chart-4` before charts ship.
7. Re-measure contrast after every colour change. The current values are in section 2.4.

Chart check method, so later measurements are comparable: simulate with the Machado 2009
matrices at severity 1.0 in linear RGB, then compare pairs with Î”E76. Measured
2026-11-23: dark `--chart-1` versus `--chart-4` is Î”E 0.5 under protanopia and 5.3 under
deuteranopia, which confirms the known issue. The closest light pair is `--chart-3` versus
`--chart-5` at 11.1 under protanopia. See section 21 for the pending replacement.

Sources: Valdez and Mehrabian 1994; Elliot 2015; Lindgaard et al. 2006; Fogg et al. 2002; Cyr,
Head and Larios 2010; Nielsen Norman Group review of polarity research; Birch 2012.

### 2.9 Page surface (Grainient, 2026-12-05)

The page background is a full-viewport WebGL2 surface from React Bits' `Grainient`
(`src/components/background/grainient.tsx`, adapted; original stored in
`docs/snippets/backgrounds/grainient.md`). It replaces the former CSS-only drifting
highlights; the CSS gradient stack in `globals.css` stays underneath as the no-JS,
no-WebGL2 and pre-hydration fallback.

- Mounted once in `src/app/(public)/layout.tsx` through `SiteBackground`, inside
  `ThemeProvider` so it follows the resolved theme.
- Fixed, `pointer-events-none`, `aria-hidden`, `z-index: -10`. Body keeps
  `isolation: isolate`, so the canvas paints above the body gradient and below every
  section, header backdrop and focus ring. It cannot intercept a click or selection.
- The component draws a static final frame under `prefers-reduced-motion: reduce`,
  watches the media query live, pauses on tab hide, stops on WebGL context loss and
  removes every listener, observer and program on unmount.
- 30fps cap and DPR 1.25: the drift is slow enough that 60fps buys nothing, and the
  cap halves full-screen fragment cost. Grain still updates at ~24fps.
- Palette values live in `src/lib/background-presets.ts`; `background-presets.test.ts`
  checks the hex values, the component clamps and WCAG AA for body, muted, link,
  destructive and status text on every stop after the shader's contrast and
  saturation, plus 3:1 for the input border.

The ramp is mirrored: cool bands reach both sides and a warm ivory centre keeps the
paper identity, instead of one blue mass on the right. That also makes the drift
visible across the whole width.

Light preset, "Paper daylight", six stops at 112deg:

| # | Hex | Role |
|---|---|---|
| 1 | `#F4F0E6` | page paper / `--background`; matches the fallback |
| 2 | `#E3EAF5` | pale signal blue, left cool band |
| 3 | `#FBF8F1` | warm ivory centre |
| 4 | `#F1F3F8` | neutral daylight |
| 5 | `#E3EAF5` | pale signal blue, right cool band |
| 6 | `#F4F0E6` | paper return, mirrors the opening edge |

Dark preset, "Night ink", six stops mirrored around the navy fold:

| # | Hex | Role |
|---|---|---|
| 1 | `#070A12` | night page / `--background`; matches the fallback |
| 2 | `#0A1424` | blue ink |
| 3 | `#0E2230` | teal counter-light |
| 4 | `#16233C` | navy fold, brightest stop, centre |
| 5 | `#0E2230` | teal counter-light, mirrored |
| 6 | `#070A12` | night return, mirrors the opening edge |

Shipped parameters (full 22-setting table in the snippet notes):

| Setting | Light | Dark |
|---|---|---|
| type / angle / bands | linear / 112 / 1 | linear / 112 / 1 |
| flow / scale / speed | 0.7 / 1.55 / 1 | 0.75 / 1.35 / 1.1 |
| softness / silk | 0.95 / 0.2 | 1 / 0.32 |
| grain amount / size / animated | 0.035 / 1.1 / yes | 0.06 / 1.35 / yes |
| contrast / saturation / variation | 0.95 / 0.8 / 3 | 1.1 / 1.15 / 7 |
| interactive / stir / click swirl | desktop only / 0.5 / off | desktop only / 0.5 / off |
| intro / lightMode | yes / no | yes / no |

At speed 1 (previously 0.32) a clean background sample changes about 7/255 per channel
over three seconds across half the viewport; dark is similar at speed 1.1. That reads as
alive without becoming a lava lamp. Reduced motion still freezes the final frame.

Contrast at the worst stop after the shader's contrast and saturation (measured 2026-12-05):

| Theme | Rendered worst stop | Foreground | Muted foreground |
|---|---|---|---|
| Light | `#DEE4EC` (from `#E3EAF5`) | 13.74:1 | 5.40:1 |
| Dark | `#0D1B38` (from `#16233C`) | 14.52:1 | 7.21:1 |

Both clear the 4.5:1 target with margin. Link, destructive, success and warning also clear
4.5:1 on the same worst stop (light 5.24, 5.14, 4.78, 4.73; dark 8.92, 6.12, 11.53, 10.99),
and the input border keeps 3.29:1 light / 3.15:1 dark, above the 3:1 interface target. Silk
shading is omitted from the measurement because it moves each stop toward a base that raises
contrast. The moving surface is decoration: it carries no meaning, no copy and no chart.

---

## 3. Typography

Guidance only since 3.3 (1.3): any family, size and treatment is allowed. The current build uses the
families below, self-hosted with `next/font`.

Loaded with `next/font/google` and self-hosted by Next. Variables are set on `<html>`.

### 3.1 Families

| Role | Family | Token | Usage |
|---|---|---|---|
| Headings and wordmark | Source Serif 4 | `font-heading` | h1 to h3, site name, editorial pull quotes |
| Body and UI | Inter | `font-sans` | paragraphs, nav, buttons, forms |
| Labels and numerals | JetBrains Mono | `font-mono` | eyebrows, dates, tags, metrics, table headers, records, code |

Add a fourth family, or replace any of these, whenever the design needs it.

### 3.2 Type scale

| Style | Desktop | Mobile | Weight | Line height | Tracking | Family |
|---|---|---|---|---|---|---|
| Display (home h1) | 112px max (8vw) | 52px | 600 | 0.88 | -0.04em | serif |
| Page title (inner pages) | 48px | 36px | 600 | 1.1 | -0.02em | serif |
| h2 | 36px | 30px | 600 | 1.15 | -0.015em | serif |
| h3 | 30px | 24px | 600 | 1.3 | 0 | serif |
| Project name (home) | 30px | 30px | 600 | 1.15 | -0.015em | serif |
| Current role (home) | 22px | 22px | 600 | 1.25 | -0.015em | serif |
| Home statement | 48px max (3.5vw) | 31px | 600 | 1.06 | -0.025em | serif |
| Hero role line (home) | 17px | 17px | 500 | 1 | -0.01em | sans, with 11px mono parts |
| Target-roles line (home) | 20px | 20px | 400 | 1 | -0.015em | serif, with 10px mono indices |
| Proof number (home) | 56px | 32px | 600 | 0.9 | -0.035em | serif, tabular-nums |
| Lead paragraph (inner pages) | 20px | 18px | 400 | 1.6 | 0 | sans |
| Body | 18px | 16px | 400 | 1.65 | 0 | sans |
| Body small | 16px | 16px | 400 | 1.6 | 0 | sans |
| UI | 14px | 14px | 500 | 1.4 | 0 | sans |
| Label | 11px | 11px | 500 | 1.3 | 0.14em | mono, uppercase |
| Caption | 13px | 13px | 400 | 1.5 | 0 | sans |
| Record text (home) | 13px | 12px | 400 | 1.6 | 0 | mono, tabular-nums |
| Code inline | 0.9em | 0.9em | 400 | inherit | 0 | mono |
| Code block | 14px | 13px | 400 | 1.6 | 0 | mono |

Home page steps: the name is 52px, then up to 112px at wide viewports through
`clamp(3.4rem, 8vw, 7rem)`; the statement is 31px, then up to 48px through
`clamp(1.95rem, 3.5vw, 3rem)`; section h2 is 30px then 36px at `sm`; project titles are 30px; the
current post title is 22px. The hero role line is 17px sans with 11px mono parts. Body small is
used for section intros, project summaries, skill values and experience body copy; the identity
summary uses Body small at 15px, then Body at `sm`.
Section openers, the header role label and the hero eyebrow use 0.16em tracking; other
labels use 0.14em. Where the home page and this table disagree, the home page code is the
current truth and the difference belongs in section 21.

### 3.3 Typography rules

Guidance only since 3.3 (1.3). The type system below is the current build; any family, size, weight
or treatment is allowed.

1. The build uses a serif for headings, sans for body and mono for labels. Use anything else if it
   looks better.
2. Body copy may be centred, left, right or full-bleed.
3. Measure of 60–70 characters reads well for body copy, but it is a suggestion.
4. Faux bold, italic and small caps are allowed.
5. `text-balance` on headings and `text-pretty` on paragraphs still help.
6. Labels may be any case, size or tracking. All caps, sentence case and mixed case are all fine.
7. Numbers in tables, metrics and dates look best in mono with `tabular-nums`.
8. Use any number of weights on a page.
9. Letter-spacing is allowed anywhere.
10. Use curly quotes and apostrophes in all copy (Iâ€™m, Airtelâ€™s). Straight quotes only in code.
11. Use an en dash for ranges (2023â€“2025) and a real minus sign for negative numbers.
12. All caps are allowed anywhere.
13. Underline anything you like; a non-link underline is a valid emphasis device.
14. Any text size is allowed. Check that it is readable at 375px.

### 3.4 Hierarchy on a page

Every page has exactly one `h1`. Headings go in order: h1, then h2, then h3. Do not skip a
level to get a size. If a size is wrong, fix it with a class, not with a different heading.

### 3.5 Writing numbers and dates

| Item | Format | Example |
|---|---|---|
| Date range | Month Year â€“ Month Year, en dash | Aug 2025 â€“ Jan 2026 |
| Year range | Yearâ€“Year | 2023â€“2025 |
| Percentage | number and % sign, no space | 69.6% |
| Score | label then number | CGPA 7.64 |
| Counts | digits for 10 and up, words below 10 in prose | 30 to 100+ calls |
| Large numbers | thousands separator | 12,400 rows |

---

## 4. Spacing

### 4.1 Base unit

4px. The current build uses the Tailwind scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Arbitrary
values are allowed; record any new one in section 21 so the scale stays legible.

### 4.2 Spacing scale in use

| Token | px | Typical use |
|---|---|---|
| `space-1` | 4 | icon to text gap, tight inline gaps |
| `space-1.5` | 6 | optical half-step: mono label to value, slash spacing |
| `space-2` | 8 | label to value, small stacks |
| `space-3` | 12 | list item gap, compact rows |
| `space-4` | 16 | paragraph gap, form field gap |
| `space-6` | 24 | block gap inside a section |
| `space-8` | 32 | gutters at tablet, group gaps |
| `space-12` | 48 | gutters at desktop, large group gaps |
| `space-16` | 64 | header-to-content on inner pages |
| `space-24` | 96 | section padding on mobile |
| `space-32` | 128 | section padding on desktop |

### 4.3 Section padding

| Viewport | Vertical padding |
|---|---|
| under 640px | 96px |
| 640px and up | 128px |

The home hero may use up to 144px above the copy. Inner pages use the table above. Every
section opens with a full-width hairline. Record any later difference in section 21.

### 4.4 Vertical rhythm inside a section

| Between | Gap |
|---|---|
| Section opener and heading | 16px |
| Heading and intro | 16px |
| Intro and first block | 48px |
| Paragraph and paragraph | 16px |
| List item and list item | 12px |
| Row and row (ruled) | 24px padding top and bottom |
| Block and block | 48px |

### 4.5 Breakpoints

| Name | Min width | Meaning |
|---|---|---|
| default | 0 | phone, single column |
| `sm` | 640px | large phone, wider gutters |
| `md` | 768px | tablet, wider gutters |
| `lg` | 1024px | laptop, desktop nav appears, 12-column grid starts, larger gutters and section padding |
| `xl` | 1280px | desktop, container reaches 1200px |

Test every page at 375px, 768px and 1280px. Also check 320px for overflow and 1920px for
runaway stretching.

---

## 5. Layout

### 5.1 Container

- Current container: 1200px (`max-w-content`), centered. Any width and alignment is allowed.
- Gutters: 20px under 640px, 32px from 640px, 48px from 1024px.
- Nothing may overflow the container horizontally on any page. Wide tables scroll inside
  their own wrapper. See section 13.

### 5.2 Grid

- 12 columns from `lg`. Content blocks start and end on column lines.
- Column gap 32px at `lg` and above.
- Below `lg`, everything is a single column in reading order.

### 5.3 Radius, borders, shadows

Guidance only since 3.3 (1.3). Any radius, border and shadow is allowed.

| Property | Current build |
|---|---|
| Radius | 6px (`--radius`). Small controls 4 to 6px, cards 6px, overlays 6px. The home bento card uses `rounded-2xl`, which resolves to 10.8px; section 25.2, recorded in 21.1 |
| Pills | Allowed |
| Fully round buttons | Allowed |
| Borders | 1px hairline, `--border` |
| Input borders | 1px, `--input` |
| Shadows | Used on overlays today. Allowed on cards, buttons and the header |
| Home bento card | `--card` fill, 1px `--border`, `rounded-2xl`. Shadow, ring and gradient are allowed |
| Rule weight | 1px today. Any weight is allowed |

### 5.4 Margin spine

The current composition for long pages. Any layout is allowed; this one is a proven default.

- A 12-column grid with a 3-column margin for metadata (section numbers, dates, row labels).
- 8 columns of content starting at column 5. Column 4 is breathing room.
- Sections on a long page line up down the page.
- Below `lg`, the margin content stacks above the content it describes.

### 5.5 Section opener

- Format: `01 / Selected work` in the margin, set as a mono label.
- Heading and intro sit in the content column.
- A full-container-width rule runs above the opener.
- A table or list inside the content column starts its own inset rule.
- Every anchor target carries `scroll-mt-24` so the sticky header never hides it.
- Numbering is used on the home page only. Inner pages use a plain mono label such as
  `About`, without a number.

### 5.6 Cover band (home only)

- The home hero closes with a three-cell practical band: Based in, Open to relocate, Languages.
- Cells are divided by hairlines and share equal width from `sm`; each label carries a small
  16px lucide icon in `--link`.
- Below `sm`, the cells stack, each a mono label over a value.
- The band sits between the identity grid and the proof ledger; the ledger is a separate
  four-cell table, not part of this band.
- The languages fact moved here from the toolkit card in Home 3.6.

### 5.7 Contents index (home only)

- Numbered anchor links to the home sections, in the hero's right margin on desktop.
- Hidden below `lg`. The copy and actions lead straight to the first section on phones and
  tablets, with no index block between them.
- One column in the hero's right margin from `lg`.
- It is one component. Use it on any page where it helps.
- Home 2.0 retires the contents index on `/`. The current card and the proof ledger (sections
  25.5 and 25.6) occupy the hero's right column. The pattern is used on no page.

### 5.8 Alignment rules

These are the current build's alignment habits. Any alignment is allowed.

1. Left-align body text. Numbers in tables and a row action are right-aligned today.
2. Align block edges to the spine or to a column line when using the grid.
3. Align with layout, not with a few pixels of nudging.
4. Repeating the same structure for the same kind of content keeps a page calm.

### 5.9 Page templates

| Template | Pages | Structure |
|---|---|---|
| Home | `/` | working paper board: identity (7), current (5), proof ledger (12), then FileFlow (7) and n8n (5) with the GitHub row (12), toolkit (12), record (7 + 5) and the ink contact card (12); see section 25 |
| Inner | `/about`, `/experience` | page header, sections on the spine |
| Index | `/projects`, `/blog` | page header, filter dock or bar, bento cards or ruled list |
| Detail | `/projects/[slug]`, `/blog/[slug]` | page header, meta row, article body, related |
| Form | `/contact` | page header, form column, alternative contact column |
| Admin | `/admin/*` | separate shell, see section 17 |
| Status | `404`, loading, error | centered single block, see section 18 |

---

## 6. Motion

### 6.1 Durations and easing

| Use | Duration | Easing |
|---|---|---|
| Hover and press | 150ms | ease-out |
| Color and border change | 200ms | ease-out |
| Entrance reveal | 300ms (300 to 400ms allowed, 6.5) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Sheet slide | 250ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Availability signal | 1800ms, infinite, 250ms delay | `cubic-bezier(0, 0, 0.2, 1)` |
| Text effect (typing, scramble, split) | 600–900ms total, not per character | ease-out |
| Count-up | 900ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Ambient loop | 4–20s, infinite | linear, or ease-in-out for a pulse |
| Hover tilt / parallax response | 200ms | ease-out |

### 6.2 Lenis

- Use `autoRaf`, smooth wheel and native anchor handling.
- Do not instantiate Lenis at all when `prefers-reduced-motion: reduce` is set.
- Start and stop Lenis if the operating system setting changes while the page is open.
- Sticky headers and `scroll-mt` values must keep working with Lenis on and off.

### 6.3 Reduced motion

Every transition and animation must collapse when reduced motion is set. Motion timelines (and any
future animation library) must render their final state immediately without animating. Test with
the system setting turned on before any animation phase is accepted.

### 6.4 What Phases 1 to 8 shipped (historical)

- Hover and focus color changes
- A 1px underline on links
- A 1px nudge on arrow icons
- Sheet slide and fade
- Smooth scroll through Lenis

This was the whole allowance until 3.2. 6.5 now applies to every page.

### 6.5 Allowed from 3.2 (2026-12-03)

Animation is allowed site-wide. The previous version limited motion to reveals, a count-up and a
progress bar; that limit is retired. All of the following are allowed on any public page:

- Entrance reveals: opacity plus a short rise, 300–400ms, once per viewport entry.
- Sibling staggers of any length and any interval.
- Text effects: typing, scramble, split-word or split-character reveal, morphing, rotating words.
- Number count-ups for real figures.
- Looping ambient motion: pulsing signals, drifting surfaces, marquees, rotating rings.
- The page-wide Grainient surface (2.9) is the site's ambient loop: slow waves plus
  animated film grain, 30fps, a static final frame under reduced motion.
- Hover and focus micro-interactions: tilt, lift, nudge, underline sweep.
- Parallax and scroll-linked motion, including section-scoped pinning (6.8), that does not hijack
  the scroll.
- Chart draw-in, reading progress, page-level fades.

The following still apply to every item above, without exception:

- **Reduced motion.** Under `prefers-reduced-motion: reduce` every animation renders its final state
  immediately (6.3).
- **Content first.** Text needed for search engines or understanding must be in the HTML and readable
  before any script runs. Never hide it until an animation fires.
- **No layout shift.** Do not animate `width`, `height`, `top`, `left` or font metrics to make room.
- **No scroll-jacking.** CSS `sticky` and section-scoped pinning are the allowed exceptions (6.8).
- **Cleanup.** Every timeline, observer and timeout is disposed on unmount.
- **Keyboard parity.** Anything revealed or changed on hover also works on focus.

Phase 9 implementation:

- `src/components/motion/reveal.tsx` supplies `Reveal` and `RevealGroup`: 12px rise, 300ms,
  60ms stagger and at most six siblings. Only blocks that start below the fold are armed, so
  the first paint, no-JS and reduced-motion views are complete.
- Home Selected work rows used GSAP ScrollTrigger in `selected-work-motion.tsx`, dynamically
  imported on the home page only. `gsap.matchMedia` reverts under reduced motion; there is no
  pinning or scroll-jacking. Home 2.0 removes this import (see below).
- The reading progress bar is 2px `--link` on public article pages only. Under reduced motion
  the spring is bypassed and the bar follows the scroll position directly.
- Charts use one clip reveal per chart, 400ms: bars upward, lines left-to-right. The clip is
  applied only after mount and only when the chart starts below the fold; the server HTML,
  no-JS and reduced-motion views show the complete chart.

Home 2.0 implementation:

- The home page uses `Reveal` only. `SelectedWorkMotion` and the home GSAP import are removed.
- Below 640px the reveal is 8px and 250ms; at 640px and up it stays 12px and 300ms. The
  stagger is capped at three siblings. The reduced-motion and no-JS paths are unchanged.

### 6.6 Never allowed

These are hazards, not style preferences. They stay banned whatever else is allowed. They are the
rank-3 gates in 1.3.1: they can veto a technical implementation, never a look or a style choice.

- Scroll jacking, hijacked scroll speed, or JavaScript pinning that blocks native scroll
  (section-scoped pinning is allowed, 6.8)
- Page transition animations that block navigation or delay the next page
- Custom cursors that hide the pointer, fail 3:1 contrast, or stay on under reduced motion or touch
- Animation that hides content from crawlers, no-JS users or reduced-motion users
- Animation of layout properties that causes layout shift
- Animation that delays or intercepts interaction (buttons and links work immediately)
- Animation that ignores `prefers-reduced-motion`
- Motion that traps focus or cannot be escaped with the keyboard

### 6.7 Motion budget

These are performance suggestions, not caps:

- Six simultaneous animations is a comfortable ceiling. More is fine if the page still feels fast.
- Text effects run once per element unless the element genuinely repeats.
- Keep interaction instant: buttons and links work immediately, whatever is animating.
- Aim for cumulative layout shift under 0.1 with animations enabled.
- Anything off-screen can wait until it is scrolled to.

### 6.8 Pinned exception

CSS `position: sticky` is allowed for section headings and scrollytelling, and section-scoped
pinning is allowed for one section at a time (historically implemented with GSAP ScrollTrigger,
which is no longer installed). Neither may hijack scroll speed, block native scrolling, trap
keyboard focus or run under reduced motion; the reduced-motion and no-JS paths show the same
content without pinning.

---

## 7. Patterns for inner pages

### 7.1 Page header

- Label in the margin, set as mono 11px uppercase (for example `About`). No section number.
- Page title in column 5: serif 600, 48px desktop and 36px mobile, line height 1.1, tracking
  -0.02em, `text-balance`.
- One intro paragraph below at lead size, around 62 characters wide.
- A full-width hairline above the header block and 96px of space before the first section.
- The current build uses no ledger or contents index. Decorative elements are allowed.

### 7.2 Timeline

- One row per entry, newest first, on the margin spine.
- Date range in the margin: mono 14px, tabular numbers.
- Title as an h3, organization line below in muted text, optional bullets below that.
- Hairline between rows and 24px padding above and below each row.
- The current build uses no vertical line, dots, icons or cards. Any of them is allowed.
- Overlapping periods are shown as they are, in date order of the start. Do not hide overlap.
- Below `md`, the date range sits above the title.

### 7.3 Key-value rows

- Label in mono 11px uppercase using one third of the content width, value in body text using
  two thirds.
- Hairline between rows.
- Used for skills, personal facts and education details.
- Below `sm`, the label stacks above the value.
- Values that are lists use a comma-separated line, not bullets, unless there are more than six.

### 7.4 Tags

- Plain mono 11px uppercase text, separated by 12px in either direction. Tags may stack
  in the margin on desktop.
- The current build uses plain text. Filled chips, pills and borders are allowed.
- Tags are never the only way to identify a tool. The project summary also names it.
- On the Projects index, filter controls are a separate component, see section 7.8.

### 7.5 Lists

- The current build uses a short 8px rule or a small filled square in `--muted-foreground`.
  Emoji and default browser discs are allowed.
- List item gap 12px. Nested lists indent 24px.
- Numbered lists use mono numerals with tabular figures.

### 7.6 Pull statement

- Any number per page. Serif 600, 24px to 32px, in the content column, with a 1px rule above.
- Only used for a sentence taken from `PROFILE.md`. Never for a slogan.

### 7.7 Callout

- 1px `--border` box on the page surface with 24px padding and 6px radius in the current build.
  A fill, shadow or gradient is allowed.
- A mono label at the top (for example `Note` or `Limitation`).
- Used in case studies for limitations and assumptions. It may also appear on the home page.

### 7.8 Filter dock (Projects index)

- A hairline panel above the list, holding one button per published tool plus an `All` control.
  Each tool button carries its mark and its name; colour is never the only cue.
- The dock is a 3-column grid below `sm` and a 6-column row from `sm`. `All` sits in the panel
  header with the project count.
- The active tool is announced with `aria-pressed`, a 1px `--link` border and an `--accent` fill.
  Clicking the active tool clears the filter.
- Every control is at least 44px high. The tool buttons are 56px, so the marks stay legible.
- A spec line under the dock names the active tool's role in the builds; it is a polite live
  region. The visible count (`visible/total`) is mono and tabular.
- Filtering hides cards with the `hidden` attribute. It does not animate the list height, and a
  visually hidden status announces `Showing X of Y projects`.
- Filtering is by tool. Do not invent categories that no project uses.

### 7.9 Empty and missing content

- A page with no real content yet shows a short honest line, for example "No posts yet."
- Never fill a gap with placeholder testimonials, fake logos or lorem ipsum.
- The Testimonials page stays hidden, and out of navigation, until real ones exist.

### 7.10 Skills inventory

Used on the Skills section of the About page. There is no separate toolkit section elsewhere; Home shows the names only (`homeSkillGroups` in `src/lib/skills.ts`).

Structure, following the spine of section 5.4:

- Each category is one row of the 12-column grid: the category label is an h3 in the 3-column margin (serif, 24â€“30px, weight 600); the item rows live in the 8-column content column.
- Each item is a ruled row of a `dl`: the item name uses the Education section's margin-label style â€” Inter Mono 11px, uppercase, 0.14em tracking, `text-muted-foreground` â€” matching a line like "MBA, Business Analytics"; it sits in the left column. When the item has a qualifier, the qualifier sits on the right (2/3) of the row, in the style of the Education institution line: Inter 16px, `leading-relaxed`, `text-foreground`, for example "Rathinam Global University, Coimbatore, 2023â€“2025. CGPA 7.64." and "scripting, automation, file handling".
- Rows are separated by a 1px `--border` hairline; rows carry 24px vertical padding (section 4.4).
- Category order: Databases and querying, Programming, Data and spreadsheets, Analytics and automation (the analyst stack first), then Tools, Soft skills, Languages.
- Below `lg` the h3s stack above their rows.
- The current build does not use stars, percentages, bars, grouped tags or a flat comma list here.
  Any of them is allowed if it reads better.

---

## 8. Buttons and links

### 8.1 Button hierarchy

| Level | Style | Use |
|---|---|---|
| Primary | solid `--primary`, `--primary-foreground` text | the main action; more than one is allowed |
| Secondary | outline, `border-input`, foreground text | the second action |
| Tertiary | text link with an icon | quiet actions such as resume download |
| Destructive | solid `--destructive` | admin delete, usually after confirmation |

### 8.2 Button specification

- Height 44px minimum. Horizontal padding 20px. Radius 6px. UI text 14px, weight 500.
- Label is a verb or verb phrase in sentence case: "View projects", "Send message".
- Icon, if any, is 16px lucide, placed after the label for forward actions, before for
  download. Icon is `aria-hidden`.
- Hover: background shifts to `--primary-hover` (light `#1B2E52`, dark `#D8DBE0`). 150ms.
- Focus: 2px ring in `--ring` with 2px offset. Never removed.
- Disabled: reduced contrast is allowed, but the label stays readable at 3:1 or better, and the
  reason is stated near the control when it is not obvious.
- Pressed: a 1px settle, `translate-y-px`, 150ms. Scale and bounce are allowed.
- Loading: label changes to a verb ending in "ing" and the button is disabled. No spinner on
  its own without text.
- Buttons that navigate are links styled as buttons, using the `a` element. Buttons that act
  use the `button` element.

### 8.3 Links

- Inline links in prose are underlined in the current build, in `--link`, with the same focus ring.
  Any treatment is allowed as long as links stay distinguishable without colour alone (11.5).
- Hover changes to `--link-hover`. The underline thickness does not change.
- External links show a small `ArrowUpRight` icon and open in a new tab with
  `rel="noopener noreferrer"`. The icon is `aria-hidden`, and the link text makes sense alone.
- Links never use the words "click here". Use the destination or the action.
- A whole row can be one link (project rows). It carries a concise `aria-label` and a clear
  focus ring around the whole row.
- Download links carry the `download` attribute and name the file type: "Download resume (PDF)".

### 8.4 Link text rules

- Link text stands alone out of context. "View project" is acceptable when the row title is
  inside the same link or the `aria-label` names the project.
- Do not link entire sentences in running text.
- Do not use a bare URL as link text unless the URL itself is the content.

### 8.5 Action group (home hero CTAs)

The home hero carries its actions as one aligned action group rather than separate controls.

- One wrapped row, everything vertically centered on the 44px baseline of section 8.2. Gap 12px.
- Forward actions carry a 16px trailing icon (`ArrowRight`), `aria-hidden`, nudging 2px right
  in 150ms on hover.
- A quiet tertiary action (resume download) sits in the same row after a 1px Ã— 24px `--border`
  hairline at `sm` and up. Below `sm` the divider is hidden and the action wraps onto its own
  line, left aligned.
- The resume action renders only when `RESUME_URL` is set to a current copy; when it is unset,
  the link and its divider are omitted so no page links to a missing or outdated PDF. External
  URLs use `target="_blank"` and `rel="noopener noreferrer"` with "View resume (PDF)".
- Hover on the tertiary: muted â†’ foreground and a 1px underline.
- Full-width slabs and stacked groups are allowed; every target still meets the 44px minimum.
- The single 2px `--ring` focus ring comes from the global `:focus-visible` rule in
  `src/app/globals.css`; it appears once on every button, link and action.

---

## 9. Navigation pieces

### 9.1 Nav link

- 14px, weight 500, Inter. Muted by default, foreground on hover and when current.
- The current item has a 1px foreground underline inset from the text edges and carries
  `aria-current="page"`.
- Hover and keyboard focus show the same underline at 40% opacity, so the link confirms it is
  interactive before it is clicked.
- 44px hit height.

### 9.2 Navigation items

Home, About, Projects, Blog, Experience. Contact is not a row: it is the header's single
primary action (a solid button) and the mobile sheet's full-width button, so the same
destination never appears twice. Testimonials and Admin are not in the nav. Admin is
reachable by direct address only. Items for pages not yet built may 404 during development,
but no site is deployed publicly until every nav target exists.

### 9.3 Theme toggle

- Icon-only ghost button: 44px through tablet, 36px at desktop width.
- Accessible label describes the action: "Switch to dark theme" or "Switch to light theme".
- Moon and sun icons are swapped with CSS classes so there is no icon flash on load.
- The toggle follows the availability line and precedes the primary action on desktop. It is
  the first control in the mobile bar.

### 9.4 Mobile menu

- shadcn Sheet from the right, 85% width, maximum 320px. The row list scrolls; the footer stays
  at the bottom edge.
- Header: serif site name, mono role label below it, and a hairline. The close button is 44px
  and is the first focus stop, matching its position at the top right.
- Five rows, 56px high, separated by hairlines. Each row carries a decorative mono index
  (`01` to `05`), the label, and a 16px arrow that nudges 1px on hover.
- Footer: availability line, location and relocation line, a full-width Contact button, and
  GitHub and LinkedIn text links with 44px hit height.
- Focus is trapped inside while open. Escape closes. Focus returns to the menu button after
  closing. Choosing a row or the Contact button closes the sheet.
- The current page is underlined, as on desktop.
- The overlay uses the `--overlay` token. Shadows are allowed here and anywhere else.
- The menu button has an accessible label ("Open menu") and `aria-expanded`.

### 9.5 Skip link

- First focusable element on every page. Hidden until focused, then visible at the top left
  with a clear background and the standard focus ring.
- Targets `main` with `id="main"`.

### 9.6 Breadcrumbs

- Used on detail pages only: `Projects / FileFlow`. Mono 11px uppercase, muted, with the last
  item as plain text and `aria-current="page"`.
- Not used on top-level pages.

### 9.7 Pagination

- Used only if the blog or project list grows beyond twelve items.
- Previous and next as text links with arrows, plus the current page number in mono. A page
  number strip of any length is allowed.

---

## 10. Icons and imagery

### 10.1 Icons

- The current build uses lucide-react at 16px beside text and 20px when standing alone. Any icon
  set, size, stroke width or emoji is allowed.
- Decorative icons are `aria-hidden="true"`. Icons that carry meaning on their own have an
  accessible label.
- Brand logos, hand-drawn marks and emoji are all allowed.
- Icon color follows the text color of the element it sits in, or any colour the design needs.

### 10.2 Images

- Use `next/image` with explicit width and height, or `fill` inside a sized container, so no
  layout shift occurs.
- Every meaningful image has useful alt text. Decorative images have empty alt text.
- Borders, frames, drop shadows, tilt and filters are allowed.
- Screenshots are cropped to the relevant area and show real data only. Device mockups are allowed
  as decoration, but never as a substitute for real output.
- Provide a caption in the caption style (13px, muted) when an image needs explaining.
- Compress to modern formats. Hero or header images are optional.

### 10.3 Portrait photo (optional)

- A photo may appear anywhere, including the home hero, at any size, with any border, filter or
  overlay. Keep alt text and a sensible crop.

### 10.4 Favicon and social image

- Favicon: `src/app/icon.svg`, a serif "K" monogram on the paper color. The default Next
  `favicon.ico` is removed.
- Social share image: the current build uses a plain paper background, the name in Source Serif 4
  SemiBold and a sans title line. Any artwork, gradient or decoration is allowed.
  `src/lib/og.tsx` renders one shared 1200x630 card; stable route handlers
  at `/opengraph-image` and `/twitter-image` serve it so every page can reference the same URLs.
- Satori cannot read CSS custom properties, so the card uses the literal light-theme values in
  `src/lib/brand-colors.ts`; keep that file in sync with `:root`.

---

## 11. Accessibility

Target: WCAG 2.2 level AA on every page, in both themes.

### 11.1 Structure

- One `h1` per page. Headings in order.
- Landmarks: `header`, `nav`, `main`, `footer`. One `main` per page with `id="main"`.
- Sections carry `aria-labelledby` pointing at their heading.
- Lists are real lists. Tables are real tables with header cells.

### 11.2 Keyboard

- Everything reachable and operable with the keyboard, in a logical order.
- Tab order on every page: skip link, wordmark, navigation, theme toggle, menu button,
  content, footer.
- No keyboard traps except inside open dialogs and sheets, where focus is contained on
  purpose and released on close.
- Interactive elements respond to Enter, and buttons also to Space.

### 11.3 Focus

- Visible 2px ring in `--ring` with a 2px offset on every link, button, input and summary. Any
  other visible treatment is allowed at 3:1 contrast.
- Never remove a focus indicator. Never animate the ring.
- Focus ring contrast is at least 3:1 against the surrounding color in both themes.
- After a route change, move focus to the page `h1` or to `main`.

### 11.4 Targets and text

- Touch targets are at least 44px by 44px. On a fine-pointer desktop, controls may go down to
  24px with 24px of spacing (WCAG 2.2 AA target size). Dense admin tables may use 36px.
- Body text 16px minimum on mobile. Allow zoom to 200% without loss of content or function.
- Do not disable pinch zoom.
- Reflow to a single column at 320px width without horizontal scrolling, except for data
  tables and code blocks, which scroll inside their own container.

### 11.5 Color and contrast

- Use the measured values in section 2.4. Text 4.5:1, large text 3:1, interface boundaries 3:1.
- Do not communicate state with color alone. Errors have an icon and text. Active filters have
  an underline.

### 11.6 Motion

- Respect `prefers-reduced-motion` everywhere. See section 6.3.
- No content flashes more than three times per second. No autoplay media.

### 11.7 Forms

- Every field has a visible, persistent label above it. Placeholders are examples, never labels.
- Errors are announced to assistive technology and linked to their field. See section 14.

### 11.8 Text alternatives

- Images, charts and diagrams have text alternatives. A chart also has a short written
  summary of its finding and, where practical, a data table.
- Icon-only buttons have an accessible name.

### 11.9 Language and metadata

- `<html lang="en">`. Every page has a unique, descriptive title.
- Page changes are announced to assistive technology through normal navigation and focus.

### 11.10 Testing routine for each phase

1. Tab through the whole page with the keyboard only.
2. Turn on the operating system reduced motion setting and reload.
3. Zoom to 200% and to 400% width reflow.
4. Check both themes for contrast on every new component.
5. Run `eslint` with the `jsx-a11y` rules and fix every warning.
6. Describe the result in words at 375px and 1280px.

---

## 12. Header and footer

### 12.1 Header

- Height 64px on mobile and 72px at desktop width. Sticky at the top. 1px bottom border.
- Background: the current build uses the page paper at about 80% opacity with a light backdrop
  blur, so content scrolls under it without a hard edge. Any header treatment is allowed,
  including tint, gradient, shadow or full glassmorphism.
- Contents, left to right: the wordmark (serif, about 20px) with a 1px vertical divider and the
  mono role label at `md`; the navigation pushed to the right; a 1px vertical divider; a mono
  availability line marked by a 4px `--link` square at `xl`; the theme toggle; and the Contact
  primary action at `lg`.
- The availability line is text as well as a square. Colour never carries the meaning alone.
- The Contact action is a link styled as a button (44px, section 8.2), not a sixth navigation
  row. It carries `aria-current="page"` on `/contact` and keeps its normal fill; the page
  heading supplies the visual location.
- Density ladder: under `md` the bar shows the wordmark, theme toggle and menu button only.
  The role label appears at `md`; navigation, the divider and the Contact action at `lg`; and
  the availability line at `xl`. At 768px the sheet carries navigation and Contact, because
  five links plus the action do not fit without crowding. Nothing may overflow at 1024px; if
  it does, hide the role label before hiding the action.
- If the blur ever causes legibility or performance problems, replace it with a solid
  `--background` fill.

### 12.2 Footer

- 1px top border. 14px muted text. Copyright on the left, links on the right on one baseline.
- Links are plain text with a small external arrow and 44px hit height: GitHub, LinkedIn.
- No email address and no phone number. The contact route and the validated form are the only
  contact path shown.
- Below `md`, the copyright sits above the links.

### 12.3 Shell behavior

- The header and footer render on every public page. The admin area uses its own shell.
- The `main` area fills the remaining height so the footer sits at the bottom on short pages.

---

## 13. Data presentation

This is an analyst portfolio, so tables, charts and code are first-class content.

### 13.1 Tables

- Real `table` elements with `thead`, `th scope` and `caption` or a nearby heading.
- Numbers in mono with `tabular-nums`, right-aligned. Text left-aligned. Header labels in mono
  11px uppercase.
- The current build uses a 1px hairline between rows. Zebra stripes, vertical rules and cell
  borders are allowed.
- Header row has a `--muted` fill and a 1px rule below it in the current build.
- Row padding 12px vertical and 16px horizontal. Compact tables use 8px vertical.
- Wide tables scroll inside a wrapper with `overflow-x: auto`, a visible focus ring, and
  `tabindex="0"` plus a label so keyboard users can scroll it.
- State the unit in the header (for example `Revenue (INR)`), not in every cell.
- Show a source line under the table: `Source: ...` in caption style.
- Sample or synthetic data is labeled as such, in plain words, next to the table.

### 13.2 Charts

- Chart colors come from `--chart-1` to `--chart-5` in the current build. Any palette, order,
  gradient or hard-coded colour is allowed.
- Title states the finding, not the topic: "Orders peak on Fridays", not "Orders by weekday".
- Axes have labels with units. Gridlines are 1px `--border`, horizontal only in the current build.
- 3D, gradients, shadows, pie charts of any size and dual axes are all allowed.
- Do not rely on color alone. Use direct labels at line ends or distinct marker shapes, and
  vary line style when series cross.
- Bars usually start at zero. A line chart may start above zero when the axis break is obvious.
- Include a one-sentence written summary of the finding under every chart, and a link to or
  display of the underlying table where practical.
- Include a source line and the time period in caption style.
- Charts have an accessible name and a long description (`aria-describedby` to the summary).
  Each chart also repeats its values in a visually hidden table for screen readers.
- Animation: lines and bars may draw in once, 400ms, only when reduced motion is off.
- Charts are hand-built server components in `src/components/blog/`: `BarChart` uses HTML/CSS
  bars and `LineChart` uses inline SVG. Both read their colors from `--chart-1` to `--chart-5`
  in the current build. Phase 9 adds two small client wrappers in `chart-draw-in.tsx`:
  `BarDrawIn` clips the bars upward and `LineDrawIn` clips the lines left-to-right. Each chart
  runs one 400ms animation, only after mount and only when the chart starts below the fold. The
  server HTML, no-JS and reduced-motion views show the complete chart. The admin preview passes
  `animateCharts: false`, so `/admin` runs no chart motion.

### 13.3 Data stories

- A case study that includes a chart follows: question, data, method, finding, limitation.
- Never present a result that the analysis did not produce. Mark unknown numbers as TODO in
  development and remove the section before launch if it cannot be filled with real data.

### 13.4 Code blocks

- Mono 14px (13px on mobile), line height 1.6, on `--muted` fill with a 1px `--border` outline
  and 6px radius, padding 16px.
- Horizontal scroll inside the block in the current build. Wrapping SQL or Python is allowed.
- A language label in mono 11px uppercase at the top right of the block (`SQL`, `Python`).
- A copy button is optional and, if added, has an accessible label and a visible confirmation
  that does not rely on color alone. Phase 8 has no copy button.
- Syntax highlighting uses a two-tone scheme from the tokens: keywords in `--link`, comments in
  `--muted-foreground`, strings in `--chart-3`, everything else in `--foreground`. Contrast
  must be checked in both themes. Phase 8 uses a hand-written SQL/Python tokenizer in
  `src/lib/blog/highlight.ts`; unknown languages render as plain text.
- Inline code uses mono at 0.9em with a `--muted` background and 2px radius, padding 2px 4px.
- Show real, runnable code only. Long listings link to the repository instead of pasting
  hundreds of lines.

### 13.5 Metrics

- A metric is a mono number at 32px to 48px with a mono label below it, in a row divided by
  hairlines, in the current build. Icons, cards and arrows are allowed.
- Only real figures from `PROFILE.md` or a real analysis. Never decorative numbers presented as
  real. A decorative figure must be labelled as illustration.
- The Airtel call volume (30 to 100+ calls per day) is the only figure on the resume today.

---

## 14. Forms

Used on `/contact` in Phase 5 and in the admin area in Phase 7.

### 14.1 Fields

- Label above the field, 14px weight 500, always visible.
- Input height 44px, 1px `--input` border, 6px radius, 12px horizontal padding, background
  `--background`. Text area minimum height 144px.
- Optional helper text in caption style below the label or the field.
- Required fields are marked in the label text ("Required"), not only with an asterisk.
- Placeholder text is an example only and is never the only label.
- Field gap 24px. Group gap 48px.

### 14.2 States

| State | Style |
|---|---|
| Default | `--input` border |
| Hover | border darkens one step |
| Focus | 2px `--ring` outline with 2px offset, border stays |
| Invalid | `--destructive` border, error text below with an icon |
| Disabled | muted text, no pointer, reason stated nearby when unclear |
| Success | confirmation message below the form with a check icon and text |

### 14.3 Validation

- Zod schemas shared between client and server. The server is the final authority.
- Validate on blur and on submit. Do not show errors while the visitor is still typing the
  first time.
- Error text says what is wrong and how to fix it: "Enter an email address like
  name@example.com." No blame, no jargon.
- Errors are linked to fields with `aria-describedby` and announced through a live region.
- On submit with errors, focus moves to the first invalid field and a summary appears above
  the form.

### 14.4 Contact form specifics

- Fields: name, email, message. An optional subject is allowed. Nothing else.
- A hidden honeypot field and server-side rate limiting through Upstash protect against spam.
  The honeypot is never visible to people or assistive technology.
- Sending shows a button label of "Sending" and disables the form. Success replaces the form
  with a short confirmation and a link back home. Failure keeps the entered text and shows a
  plain error with a retry.
- The destination address comes from `CONTACT_EMAIL`. It is never written into the page.
- A short line states how long a reply usually takes only if that is true. Otherwise omit it.

### 14.5 Privacy

- A short note beside the form says the message is used only to reply and is not shared.
  Keep it truthful. Do not collect anything beyond the three fields.

### 14.6 Contact page layout (2026-12-10)

The owner supplied a full contact-page mock; it is rebuilt in the site system, not pasted.

- `/contact` is a 5/7 split at `lg`. Left: availability pill, `Start a conversation` h1,
  relocation sentence with the amber mark, two honest fact tiles, a form-only reply card,
  base/relocation/local-time definition list, and the GitHub/LinkedIn rows. Right: the
  validated form card with a 4px primary top rule.
- Mode control: `Message` and `Request intro` are pressable buttons with `aria-pressed`, not
  ARIA tabs. Intro mode reveals three preferred windows (weekday morning, afternoon, evening;
  IST) and changes the submit label. The selected window is a preference appended to the
  message so the request carries it. Nothing is booked and no reply time is promised.
- Topic chips set the optional subject only. They use the three target-role names plus
  `Project question`.
- The mock's published email + copy control and its `Replies within 24-48h` tile are removed.
  DESIGN 14.4 and 20 keep the address out of the page, and rank 2 forbids invented response
  times. The email block becomes a form-only `Replies by email` link to `#contact-form`.
- The message counter caps the UI at 500 characters; the shared schema still accepts 2000.
- The IST clock is a client island; server HTML shows `IST (UTC+5:30)`. Both columns settle
  once at 240ms under `no-preference` and render final under reduced motion.

---

## 15. Projects and case studies

### 15.1 Projects index

- Page header with a mono eyebrow, the `Projects index` h1, the published intro, and the filter
  dock in the right column from `lg` (7.8).
- Below it, one bento card per published project. Each card is an article, not a single anchor:
  it contains real tool-filter controls and a sample panel, so the titled CTA is the route to
  `/projects/[slug]`.
- FileFlow spans the full width as a 5/7 split: narrative and spec chips on the left, a three-view
  sample workbench on the right. The workbench is labelled as a sample with synthetic names.
- n8n spans the full width with its narrative and tool chips on top and the five-stage pipeline
  below. The inspector describes the selected stage; it shows no invented score or timing.
- The earlier portfolio uses a 6/6 split, with a decorative interactive grid labelled as an
  illustration.
- The dock and the tool chips on each card drive the same filter. Cards are ordered by relevance
  to analyst roles, not by date.

### 15.2 Project detail

Meta row (mono labels): Type, Tools, Status, Links. Then the body in this order:

1. **Summary.** Two sentences on what the project is.
2. **Problem.** What needed doing and for whom, only if known and true.
3. **Approach.** What was built or analyzed and how.
4. **Tools.** Names of tools and why each was used.
5. **Result.** Only outcomes that exist. If none are measured, say "No measured result yet."
6. **What I learned.** Short and specific.
7. **Links.** Repository and live demo where they exist.

Each section is an h2 with the section opener pattern. Mark missing facts as TODO during
development. A TODO must never ship.

`/projects/fileflow` and `/projects/n8n-ai-career-platform` use the owner-supplied explanation
layouts in 15.6 and 15.7. Every other slug keeps the ruled body above.

### 15.3 Honest framing

- Say "personal project" where that is true. Do not imply clients, users or revenue.
- The n8n and Ollama project is an automation project. Describe it as automation. Do not
  stretch it into an analytics claim.
- The earlier portfolio site is described as a front-end project in HTML and Tailwind CSS.

### 15.4 Analysis case studies (add as they are created)

- Each follows section 13.3: question, data, method, finding, limitation.
- Include the dataset name, its source and licence, and the number of rows used.
- Show the SQL or Python that produced the result, in a code block or by linking to it.
- Include one chart or table that states the finding, with a written summary.
- State limitations plainly. Recruiters trust candidates who name what the analysis cannot show.

### 15.5 Media

- Screenshots show real output where they claim to. Crop to the relevant area. Add alt text and a
  caption.
- Stock imagery and device mockups are allowed as decoration.

### 15.6 FileFlow explanation page

`/projects/fileflow` only. The owner supplied a complete page and asked for it as-is; the site's
header, breadcrumb and footer stay, and the mock's own header, segmented nav, theme toggle, back
link and footer are not duplicated.

- **Hero.** Two mono badges (`01 · File automation`, the published status), a Python badge, the
  h1 `FileFlow explanation`, the published summary, a jump link to the walkthrough, four spec
  tiles (SHA-256, EXIF, two-phase verify, log + report) and a record line with status, result and
  tool. The record line carries the honest `No measured result yet.` from the database.
- **Before and after.** A sample inbox, a two-phase hub and the sorted tree. A toggle highlights
  the duplicate pair by border colour, with no motion. Names are synthetic, and the caption says
  so; file sizes are shown as type tags instead.
- **Five-step inspector.** WAI-ARIA tabs (vertical, roving tabindex, arrow/Home/End keys). Each
  step shows a file name, a badge, a five-segment progress rail, a Python sketch, sample output,
  and the visible note `Illustrative sketch of the approach, not the submitted source.` No run
  count, timing or version number appears.
- **Reliability and modules.** A two-phase explanation with a sample error state (`PermissionError`,
  original kept) and a labelled `Sample state` caption. A module chip row drives a live readout;
  the panel is labelled `Illustrative module sketch.`
- **Next project.** Derived from the published `sortOrder`, so it stays correct when the archive
  grows.
- **Copy rules.** All prose restates `PROFILE.md`; implementation detail lives only inside the
  labelled sketches. Nothing in the page may claim a measured result.

### 15.7 n8n AI Career Platform explanation page

`/projects/n8n-ai-career-platform` only. The same rules as 15.6 apply: the owner supplied the
layout, the site header, breadcrumb and footer stay, and the mock's own header, nav, theme toggle
and footer are not duplicated.

- **Hero.** Two mono badges (`02 · Automation & local AI`, `5-stage pipeline · Local model`), the
  published tool pills (n8n, Ollama, Google Sheets), the h1, the published summary, a jump link to
  the walkthrough, four spec tiles (orchestration, local inference, deduplication, destination) and
  a record line with status, result and tools.
- **Five-stage band.** The mock's measured-impact proof numbers and timed before/after chart are
  replaced by an honest "One run, five stages" card and a qualitative "Review effort" card. The
  comparison carries a caption saying it is not a measured time saving.
- **Workflow and inspector.** Five WAI-ARIA tabs (horizontal on desktop, stacked on mobile, roving
  tabindex, arrow/Home/End keys). The node graph, a sample funnel with no counts, a channel/output
  detail card and a JSON payload sketch share one tabpanel. Visible notes:
  `Illustrative funnel shape for one run. No counts are shown.` and
  `Illustrative sketch of the pipeline, not captured output.`
- **Scorer and sheet.** Three sample listings drive a live readout with a score bar and skill
  chips. The sheet preview lists the same synthetic rows. Both are captioned:
  `Sample listings and scores are synthetic. No measured results are shown.` and
  `Illustrative sheet preview with synthetic rows.`
- **Architecture notes.** Three cards (local model over cloud API, company + role dedupe, Google
  Sheets as the review surface), limited to the published approach.
- **Navigation.** The shared `src/components/projects/project-nav.tsx` derives the previous and
  next project from `sortOrder`; FileFlow falls back to `All projects` because it has no
  predecessor.
- **Copy rules.** No run counts, timings, cost figures, model versions, score thresholds or
  "production" claims. The mock's "Llama 3.1", "50 scraped", "11 dupes", "39 scored", "14 logged",
  "Row #148", "95%", "1.4s", "$0.00" and "fit score ≥ 75" are not published facts and must not
  reappear. All prose restates `PROFILE.md`.

---

## 16. Blog and long-form text

### 16.1 Article layout

- Page header with title, date (mono) and reading time (mono), then the body in a single
  column of 62 to 70 characters, on the spine's content column.
- Body 18px desktop and 16px mobile, line height 1.65.
- Headings inside the article: h2 serif 32px with 64px space above and 16px below, h3 serif
  24px with 40px above and 12px below.

### 16.2 Elements

| Element | Rule |
|---|---|
| Paragraph | 16px gap, left aligned |
| Blockquote | 1px left rule in `--border`, 24px left padding, serif 20px; a quotation icon is allowed |
| Lists | section 7.5 |
| Inline code | section 13.4 |
| Code block | section 13.4 |
| Table | section 13.1 |
| Figure | image or chart with a caption in caption style below |
| Horizontal rule | 1px `--border`, 64px space above and below |
| Footnote | numbered in mono, listed at the end under a rule |

### 16.3 MDX components

- The fixed set is `DataTable`, `BarChart` and `LineChart`, plus the standard Markdown
  elements. `remark-gfm` adds tables and footnotes. Arbitrary HTML and unknown JSX are rejected.
- The authoring guard rejects imports/exports, raw HTML, level-1 headings and `{...}` child
  expressions. Attribute expressions are allowed only on the three custom components.
- Headings h2-h4 get stable anchor ids so sections can be linked; existing ids such as the GFM
  footnote heading are preserved.
- `@mdx-js/mdx` 3.1.1 `evaluate()` runs in a server-only module at request time. There is no
  `next-mdx-remote`.

### 16.4 Metadata

- Each post has a title, a description of at most 160 characters, a date, and tags drawn from
  the same vocabulary as projects.
- Only publish posts that are finished. Drafts are never listed or indexed.

### 16.5 Reading aids

- A 2px reading progress bar in `--link` is allowed in Phase 9 and respects reduced motion.
  Phase 9 renders it on public `/blog/[slug]` pages only, never in the admin preview. Under
  reduced motion the spring is bypassed and the bar follows the scroll position directly.
- Floating share buttons, popups and newsletter modals are allowed. They must not block
  navigation or trap focus.

---

## 17. Admin area (Phase 7)

- Protected by Auth.js. Not linked from the public navigation. Not indexed (`noindex`).
- Uses its own simple shell: a header with the site name, the signed-in state and sign out,
  and a left list or top tabs for Projects, Posts, Testimonials, Messages and Status. Five tabs
  do not fit one row at 375px, so the tab list wraps with `gap-x-4 gap-y-1` and a `min-h-12`
  bar rather than scrolling sideways.
- Does not follow the editorial grid. It may use shadcn defaults for tables, dialogs and forms
  inside the same color, type and radius tokens.
- Denser layout is allowed: 36px controls with 24px of space between targets, 14px text.
- Every destructive action asks for confirmation in a dialog that names the item.
- Every form uses the same validation rules as section 14.
- Success and error messages use the status tokens and include text.
- The admin never displays or logs secrets. Environment values stay on the server.
- Public pages never import admin components.

### 17.1 Status editor

`/admin/status` edits the single row that feeds the home cover header (25.4). One `SiteStatus`
row (`id = 1`) holds `label`, `tone`, `visible` and `updatedAt`; `saveStatus` upserts it and
revalidates `/`. The route is rebuilt from the owner-supplied Stitch screen "Admin Status —
Koushik C (Premium Interactive Studio)" (`a2628eb6405143a1abd22cd4b2b22c04`, revised capture
2026-12-17) as one client island (`src/components/admin/status-form.tsx`) over the existing
`getAdminStatus` read and `saveStatus` Server Action. No dependency was added.

- Header: serif "Status" title, the availability line, Reset and Save status buttons.
- Two-column studio grid from `lg` (7 / 5), stacked below. Left Card 01 Status Configuration:
  numbered `01` badge, activity icon, Presets pill, `Status line (Required)` input with a live
  `n / 60` counter and progress bar, the "Shown after Profile" hint, then four inline quick-fill
  chips in a labelled group. The mock's unsupported chips ("Available for full-time",
  "Interviewing — open to offers", "Open to remote & hybrid") and preset samples ("Available for
  freelance data projects", "Currently heads down on research") are replaced with `PROFILE.md`
  facts: Open to Data Analyst / Business Analyst / MIS Analyst roles and Working at ObjectWays.
  A chip fills the line and sets a matching tone (Working for ObjectWays, Available for the
  open-to lines); Presets cycles the three compact profile lines including the relocation cities
  line.
- Card 02 Lamp Tone & Visibility: three native radio tone cards (Available / Working / Closed),
  each with an icon, 8px tone dot, description and selected check, plus a native
  `role="switch"` visibility checkbox. Off leaves only `Profile` in the preview header; the row
  is kept.
- Right sticky preview from `lg` (`top-32` clearing the admin chrome): `Live Home Cover
  Preview` (or `Home Cover Preview` when hidden/empty), `Home cover` tag and Live / Hidden chip,
  dot-grid backdrop (`status-dot-grid` in `globals.css`), miniature cover header with `Profile /
  dot + uppercase line`, skeleton placeholders, the explanatory line, and a footer with `Public
  header bar` and a real `View home` link to `/` (the mock's `koushikc.dev` domain is not
  reproduced), then the full-width Save status button.
- Both Save buttons submit the same react-hook-form + shared `statusSchema` (trimmed required,
  max 60 characters). Server field errors map back to inputs and focus the first invalid field;
  the polite toast (4s, cleaned up on unmount) announces success and calls `router.refresh()`.
  Reset restores the saved server values. Reduced motion disables the progress and card-shadow
  transitions. The mock's header and footer are omitted because `src/app/admin/layout.tsx`
  already supplies the admin shell.

### 17.2 Projects workspace

`/admin/projects` is a workspace, not a table. Every number and control reads real data:
nothing is mocked, and no status text is invented.

- KPI strip of four tiles (total, published, featured, drafts) counted from the rows; the
  published tile prints the real "N% live" (or `None yet` when the list is empty). 2 x 2 below
  `lg`, four across from `lg`.
- One toolbar: segmented `All / Published / Featured` chips with counts, a search field that
  matches title or slug, an `Order: Asc/Desc` sort toggle and a grid/list switch. Search focuses
  on `Ctrl K` / `⌘ K`; the hint label follows the platform through `useSyncExternalStore`, so it
  never causes a hydration mismatch.
- Filtering and sorting are pure functions in `src/lib/admin/project-list.ts`, covered by
  `project-list.test.ts`; they run in the browser and never hit the database.
- Card: a wireframe preview strip (a file tree for FileFlow, a node path for the n8n workflow, a
  neutral page otherwise — decorative, `aria-hidden`, labelled by the heading), live/draft pill,
  copyable path, status and tools line, order stepper, publish and featured switches, edit link
  and a confirming delete dialog.
- The stepper calls `moveProject`, which renumbers the whole list in one transaction; it is
  disabled while a search or filter is active, because moving a filtered list would be ambiguous.
- The publish and featured switches call `setProjectPublished` / `setProjectFeatured` and refresh
  the route, so the public pages and the KPI strip update together. One polite live region
  reports the result; the toast is never the only feedback.
- Grid is one column below `md` and two above. List keeps a 256px thumbnail rail from `sm` and
  stacks the same content otherwise. The dashed "New project" row closes the list in both views.

### 17.3 Sign-in

`/admin/signin` is a split card: a brand header with the theme toggle, a dark information panel
(always dark — navy in the light theme, night in the dark theme) listing the modules, the
GitHub-only access and the no-index rule, and a plain form panel with the GitHub button, the
access-denied alert, a short note that the button reveals nothing until GitHub confirms the
account, and a back link. No security claim, badge or lock icon appears unless it is true of this
build.

### 17.4 Project editor

`/admin/projects/new` and `/admin/projects/[id]/edit` render one client island
(`src/components/admin/project-form.tsx`) in a studio layout built on the admin tokens.

- Header: back link, title and subtitle, Cancel and Save, then a readiness row. The three
  section dots follow the card headings (Core Identity, Narrative, Links & Publish) and switch
  on with content; the bar and `n/4 required` count only the four required fields (title, slug,
  summary, result).
- Two columns from `lg` (8 / 4). Left: Core Identity (title, slug, status, type, tools), Case
  Study Narrative (five counted textareas) and Links & References. Right: Publishing &
  Visibility, Live Card Preview and the save/cancel bar; sticky from `lg`, stacked otherwise.
- Typing the title generates the slug until the slug field is edited; clearing it restores
  generation.
- Status is a native radio group styled as four pills (plus the stored value when a row holds a
  custom status), so there is one real control for pointer, keyboard and screen reader. Tools are
  chips added with Enter or comma, removed with Backspace or the chip button, and sent as the
  existing comma list. Type suggestions fill the field; they never add a fact on their own.
- Published and featured are native checkboxes with `role="switch"` and a CSS track; sort order
  is a 0-999 stepper. All three submit through `saveProject` and the shared Zod schema.
- The preview reads live form values, never stored content: status, featured star, title,
  `/projects/<slug>` and the tool chips. Its wireframe banner is decorative and `aria-hidden`.
  The narrative card carries a `Plain text` chip because those columns render as plain text on
  the public page; it does not claim Markdown support.
- Client validation prints one message per field and focuses the first invalid one. The summary
  alert is reserved for errors returned by the Server Action, so no fake "saved" toast appears.
- `src/lib/admin/project-form.ts` holds `slugifyProjectTitle`, `countWords` and
  `projectReadiness`, covered by `project-form.test.ts`.

### 17.5 Posts workspace

`/admin/posts` renders one client island (`src/components/admin/posts-workspace.tsx`) over the
rows returned by `getAdminPosts()`.

- Header: title and the real rule ("Published posts appear on the public blog"), plus `New post`
  with a visible `N` key. `N` opens the editor unless focus is in a field, a dialog is open, or a
  modifier is held; `Ctrl/⌘ K` focuses the search.
- Four KPI cards: total, published (with `None live` or `Live on /blog`), drafts (`In progress`),
  and a `Public blog` card with a real link to `/blog`. No number is invented; a zero count says
  so.
- Toolbar: status pills with live counts, search over title, slug and tags, a native sort select
  (newest, oldest, title A–Z) and a grid/list switch. Pills are a pressed-button group rather than
  tabs, because there are no tab panels behind them.
- Empty state follows the mock: dot-grid panel holding a decorative MDX wireframe card
  (`aria-hidden`, with sample table/bar/line tiles) and a visible
  `Illustration · sample components, not live data` caption, then the copy, four template chips
  and a primary CTA. Each chip opens `/admin/posts/new?template=…` and prefills a section outline
  from `src/lib/admin/post-starters.ts`; the outline is prompts, not claims.
- Cards (grid from `md`, list below) show the MDX badge, date, title, description, up to four
  tags and `/blog/<slug>`, a publish switch wired to `setPostPublished`, plus Preview, Edit and a
  confirming Delete. Published rows also link to the live post.
- `setPostPublished` stamps `publishedAt` on the first publish and keeps it on unpublish, then
  revalidates `/blog`, the post, the sitemap and the admin list. Dates are formatted from the
  stored `YYYY-MM-DD` in `src/lib/admin/post-list.ts`, so server and client print the same string.
- Filtering, sorting and date formatting live in `post-list.ts`, covered by
  `post-list.test.ts`.

### 17.6 Blog analytics panel

Once `/admin/posts` has at least one row, a server-rendered panel
(`src/components/admin/post-analytics-panel.tsx`) takes the slot above the cards. With zero posts
the illustration and template chips stay, because a chart of an empty blog is not a reading aid.
The panel is not a client island: it renders on the server, needs no hydration and works with
scripts off.

- **Views by post** — bars for the five most-read published posts, all-time. Axis labels are the
  real max, half and zero; each bar carries the full title in its `title` attribute and the figure
  has an `aria-label` listing every value.
- **Views per day** — one line for the last 30 days, drawn as an inline SVG with
  `vector-effect="non-scaling-stroke"` so the stroke stays 2px at any width. Straight segments,
  not a smoothed curve, so a peak sits where the data puts it. Peak day and window total are
  printed above and below.
- **Recent posts** — five rows of Title & slug, Tags, Status, Views, Est. read, Published and
  Edit/open actions. The table scrolls inside its own card; the page never scrolls sideways.
- Zero data is a message, never a flat line: "No views recorded yet", "Nothing in the last 30
  days", "No posts published yet". Each is a sentence about the actual state.
- `Est. read` is the only derived number. It comes from `proseWordCount()` on the stored MDX
  (frontmatter, imports and exports removed, then the public blog's `countProseWords`: fenced
  code, JSX tags, link URLs and Markdown syntax dropped) at 200 words per minute, and the table
  footnote says so. There is no engagement percentage and no real-time figure, because nothing
  measures them.
- Counting: `PostView` holds one row per post per day (`@@unique([postId, day])`, cascade on
  delete). `POST /api/views/[slug]` upserts `count + 1` for a published slug only, and
  `ViewBeacon` fires it once per browser session after mount. A Server Component render cannot
  count, because a prefetch, a refresh and a build-time prerender would each register as a reader.
  No address, agent, referrer or identifier is stored; repeated calls from the same session are
  suppressed with a `sessionStorage` flag on the reader's own device.
- Before the migration runs, the table is missing and the query returns `P2021`; the panel then
  says the counter has not started instead of breaking `/admin/posts`. The migration is
  `prisma/migrations/20261216120000_add_post_views`.
- Aggregation, date bucketing and formatting live in `post-analytics.ts`, covered by
  `post-analytics.test.ts`: gap-filled day series, month/year rollover, `formatCount` boundaries,
  prose word counting and the peak day.

### 17.7 Post editor, the MDX studio

`/admin/posts/new` and `/admin/posts/[id]/edit` share one client island
(`src/components/admin/post-form.tsx`) laid out as an 8/4 studio over the existing
`react-hook-form` + `postSchema` + `savePost` path.

- Header: back link, title ("New post" / "Edit post" or the starter note), the one-line rule and
  Cancel/Save at the top right; the same pair repeats under the right rail. One submit path, and
  every button is disabled while pending.
- Step strip: the three section labels (Post Identity, Metadata & Tags, MDX Content) and a live
  `N/3 required` meter over title, description and source. Labels gain weight as their section
  fills. It is an orientation strip, not a wizard: every field is on the same page.
- Identity card: the title writes the slug until the slug field is edited by hand; the slug input
  carries a static `/blog/` prefix; the description shows a 160-character counter, a `maxLength`
  cap and an `aria-hidden` progress bar (the count is the accessible value).
- Source card: Write / Split Preview pressed-button group, `+ DataTable` / `+ BarChart` /
  `+ LineChart` insert pills that place a valid skeleton at the caret, and a live
  word/read-time readout from `proseWordCount` and the 200 wpm estimate; the counter reuses the
  public blog's `countProseWords`, so editor, admin panel and published post agree.
- Split preview: `previewBlocks()` parses headings, paragraphs, flat lists, quotes, fences and
  the three components; `previewComponent()` reads each component's own literal props and draws
  it with the real blog component, so the preview shows what will publish. A snippet with
  variables, calls, spreads or template strings renders a labelled placeholder instead of
  guessed data. The parser never evaluates JSX.
- Publishing card: a `role="switch"` button bound to `published` with an expanded hit area, a
  native date input, and a tag chip input backed by the comma-separated field (Enter or comma
  adds, Backspace removes the last, the chip's button removes one).
- Live blog card preview: title, `/blog/<slug>`, description and tags read from form state; empty
  fields show "Untitled post" and the blog-index summary copy. It is a preview of the card, not
  a stored record.
- No dependency was added. The right rail is not sticky because three cards are taller than a
  900px viewport and pinning it would hide the bottom actions.
- Pure helpers live in `post-editor.ts` and `component-preview.ts`, covered by
  `post-editor.test.ts` and `component-preview.test.ts`.

### 17.8 Testimonials workspace

`/admin/testimonials` is rebuilt from the owner-supplied Stitch screen "Admin Testimonials"
(`9c9b828f0c7d4ddfb82af27c1e43e7cb`) as one client island (`testimonials-workspace.tsx`) over
the existing `getAdminTestimonials` read and the `saveTestimonial`, `deleteTestimonial` and
`setTestimonialPublished` Server Actions. No dependency was added.

- Header: serif "Testimonials" title, the hidden-until-consented line and a "New testimonial"
  button to `/admin/testimonials/new`.
- Four KPI cards with real counts and bars: Total Testimonials, Published (only rows that are
  published AND consented, the public rule), Pending Consent (the rest, pill reads "Needs
  consent" when any row lacks consent, otherwise "Drafts") and Public Page (Hidden with a
  pulsing dot, or Live with a `/testimonials` link once a row is public).
- Toolbar: All / Published / Pending Consent pressed-button filter pills with counts, a search
  box that matches name or quote and focuses on Ctrl/Cmd+K, and a Newest first / Oldest first /
  Name A-Z select.
- Empty state (zero rows): dot-grid panel with an "Empty State" / "Preview Sample" toggle, a
  wireframe card or synthetic sample card, and the honest copy ("No testimonials yet" / "Add
  one only when a real quote and consent exist." plus "Add first testimonial"). Search, filter
  and sort update the copy. The sample card carries no invented person, quote or company and is
  labelled as an illustration, per the honesty rule (DESIGN 1.3.1 rank 2).
- With rows: cards show the quote, Consent Verified or No consent yet pill, initials, state
  line, a `role="switch"` publish toggle (consent is still required to appear publicly), Edit
  and the shared confirm Delete dialog. A dashed "New testimonial" card closes the grid; a
  filtered-to-nothing result offers Clear search and filters.
- Pure helpers live in `src/lib/admin/testimonial-list.ts` (`testimonial-list.test.ts`).
- The mock's header and footer are omitted because the admin layout already supplies the
  shell; the mock's invented sample testimonial is replaced as noted above.

### 17.9 Messages workspace

`/admin/messages` is rebuilt from the owner-supplied Stitch screen "Admin Messages" (`8eff523bbc624e2d8a1456652eb039bc`) as one client island (`messages-workspace.tsx`) over the existing `getAdminMessages` read and the `setMessageRead`, `deleteMessage` and new `sendMessageReply` Server Actions. No dependency was added.

- Header: serif "Messages" title, the contact-form line, an "Export CSV" button (real rows only, RFC 4180 escaping via `messagesToCsv`) and a "Compose / Test Form" link to `/contact`.
- Four KPI cards: Total Messages, Unread ("Needs reply"), Replied ("Archived", the existing `read: true` flag) and Contact Form (Active when `CONTACT_EMAIL`, `CONTACT_FROM` and `RESEND_API_KEY` are all present, otherwise "Needs setup") with the `/contact` link.
- Toolbar: All / Unread / Replied filter pills with counts, a search box matching sender, email or subject (focuses on Ctrl/Cmd+K), and a Newest first / Oldest first select.
- Empty state (zero rows): dot-grid panel with an "Empty State" / "Preview Sample" toggle, the "No messages yet" card with "Copy Contact Link" and "Preview Sample Inquiry", and an illustration-only split-pane sample inbox with three synthetic `example.com` inquiries, labelled as sample data. Its quick reply simulates a send; no email leaves the browser.
- With rows: split-pane inbox workspace — message list on the left (initials, unread dot, sender, email, timestamp, subject), detail on the right (subject, sender line, Mark Replied / Mark Unread, the shared confirm Delete dialog) and a Quick Reply textarea that sends a real Resend email from `CONTACT_FROM` to the sender and archives the message as replied. Email configuration stays server-side; missing variables return an honest "Email is not configured yet." error.
- Pure helpers live in `src/lib/admin/message-list.ts` (`message-list.test.ts`); the reply body is validated by `messageReplySchema` in `src/lib/schemas/admin.ts`.
- The mock's header and footer are omitted because the admin layout already supplies the shell; the mock's invented senders, agencies and developer-focused copy are replaced with synthetic analyst-role sample inquiries per the honesty rule (DESIGN 1.3.1 rank 2).

---

## 18. Status pages and states

### 18.1 404

- Centered block, serif title "Page not found", one sentence, and links to Home and Projects.
- Joke illustrations, bouncing, mascots and any entrance animation are allowed. Keep the copy clear.

### 18.2 Error

- Plain title "Something went wrong", a short sentence, a "Try again" button and a link home.
- Never show stack traces or internal messages to visitors.

### 18.3 Loading

- Skeleton rows in `--muted` in the current build. Shimmer, pulse, sweep or any loading animation is
  allowed, and reduced motion shows a still skeleton.
- Skeletons match the final layout to avoid shift.

### 18.4 Empty

- One honest line and, where useful, a link to something that has content (see section 7.9).

### 18.5 Offline and slow

- The site is static where possible, so most pages work without extra requests. Do not add a
  service worker unless a later phase explicitly asks.

---

## 19. SEO, metadata and performance

### 19.1 Metadata

- Every public page has a unique title and a 120 to 160 character description, written from
  `PROFILE.md` facts. `createPageMetadata` in `src/lib/seo.ts` truncates at a word boundary.
- Title pattern: `Page | Koushik C`. The home title is `Data Analyst | SQL, Excel & Python | Koushik C`.
- `metadataBase` and every canonical come from `src/lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL`
  first, then `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`. Preview and
  localhost origins must never appear in production canonicals.
- Each page sets its own `openGraph` and `twitter` object because Next.js shallowly merges
  metadata; the shared helper always includes the 1200x630 `/opengraph-image` and
  `/twitter-image` routes.
- `src/app/sitemap.ts` includes the six static public pages, published projects and published
  posts, and adds `/testimonials` only after a consented quote is published. `src/app/robots.ts`
  allows the public site, disallows `/admin` and `/api`, and blocks preview deployments.
- The home page carries `Person` JSON-LD built from `PROFILE.md` facts only.
- No email address or phone number in metadata or structured data. MDX `safeHref` rejects
  `mailto:` and `tel:`.

### 19.2 Performance targets

| Measure | Target |
|---|---|
| Lighthouse performance | 90 or higher on mobile |
| Lighthouse accessibility | 100 |
| Largest Contentful Paint | under 2.5s |
| Cumulative Layout Shift | under 0.1 |
| Interaction to Next Paint | under 200ms |
| JavaScript on the home page | as little as possible, Server Components by default |

### 19.3 Performance rules

- Fonts: limit weights and subsets, `display: swap`, self-hosted by `next/font`.
- Images: `next/image`, correct sizes, modern formats, lazy-load below the fold.
- Client components only where interaction or animation needs them. Motion is allowed broadly from
  3.2, but it must still live in small client islands: `Reveal`, `ReadingProgress`, `BarDrawIn` and
  `LineDrawIn` remain the base set, and every new effect is its own island under
  `src/components/motion/`. Phase 10 adds `RouteFocus` and `ThemeColorSync` (both render nothing)
  plus Vercel Analytics, which is mounted on the public layout only.
- GSAP is not installed (removed in Phase 3 cleanup, 2026-12-25). Phase 9 had one GSAP import,
  `selected-work-motion.tsx`, on the home page. Home 2.0 removed it, so `/` ships no GSAP and no
  current page imports it.
- Do not ship unused shadcn components or unused icons.
- Social images are generated at build time, so the font asset is read once at module scope and
  never ships to the browser.

---

## 20. Content voice and copy rules

All copy comes from `PROFILE.md`. Design never adds claims.

- First person, plain and confident. "Iâ€™m an MBA graduate in Business Analytics."
- Say "entry-level" honestly. Do not oversell. Do not apologize either.
- Lead with analyst identity: SQL, Excel, Python and business insight. The site itself shows
  technical skill. Do not present Koushik as a full-stack engineer.
- Sentence case for headings and buttons in the current build. Exclamation marks and superlatives
  are allowed, but they age badly.
- Words to avoid unless you mean them literally: passionate, results-driven, dynamic, rockstar,
  guru, synergy, cutting-edge, world-class, seamless, leverage (as a verb), innovative.
- No invented numbers, motivations, clients, awards or testimonials.
- Contact is through the validated form. No phone number and no email address on any page.
- Dates and numbers follow section 3.5.
- Sentences are short. One idea per sentence. Avoid stacked adjectives.
- When a fact is missing, write `TODO: ask Koushik` in development and ask. Never fill the gap
  with something plausible.

### 20.1 Words to prefer

| Prefer | Over |
|---|---|
| built | architected |
| used | leveraged |
| helped | spearheaded |
| learned | mastered |
| entry-level analyst | rising star |
| personal project | flagship product |

---

## 21. Open decisions and code differences log

Record every mismatch between this file and the code, and every pending decision. Resolve an
item by syncing the code and the file, then delete the row.

| Item | Status | Note |
|---|---|---|
| Header blur | historical | Originally a sanctioned exception; header treatment is now free (12.1) |
| Contact CTA on `/contact` | decided | `aria-current="page"` only, no visual state change; the page heading carries the location |
| Sticky Skills heading | decided | Allowed through CSS sticky, section 6.8 |
| Status tokens | added 2026-11-24 | `--success` / `--warning` in `globals.css` (primitives) plus `--color-success` / `--color-warning` in `@theme`; added in Phase 5. Measured vs background: success 5.12 light / 12.87 dark, warning 4.71 light / 12.26 dark - all pass |
| Resume PDF in repository | blocked | Ignored and untracked; a Git-based deploy will not include it. Needs a hosting decision |
| Contents index below `lg` | decided | Hidden under 1024px, section 5.7 updated |
| Home project cards | decided 2026-11-28 | Featured projects render as single-anchor bento cards (25.5) linking to the case study; the Projects index keeps ruled rows (15.1) |
| Phase 11 - bento exception | historical 2026-11-28 | The board is still the current home build, but its no-shadow/no-ring/no-gradient surface is no longer a rule. Any card treatment is allowed (25.1, 25.2) |
| Phase 11 - home h1 | decided 2026-11-28 | 40/48/56px replaces 48/60/72; inner page titles unchanged (3.2) |
| Phase 11 - home secondary button | decided 2026-11-28 | `border border-muted-foreground` added through className on `/`; the global Button variants are unchanged (25.9) |
| Phase 11 - cover band and contents index | decided 2026-11-28 | Both retired on `/`; location and relocation move into the identity card, languages into the toolkit card (5.6, 5.7, 25.4, 25.8) |
| Phase 11 - toolkit chips | decided 2026-11-28 | 28px mono chips with a 1px border, no fill, non-interactive; formerly the exception to 7.4, now just the current build (25.8) |
| Phase 11 - home motion | historical 2026-11-28 | `Reveal` only, 8px/250ms below 640px and 12px/300ms above, three-sibling stagger; GSAP removed from `/` (25.11). Superseded by the 3.2 animation decision |
| Animation allowed | decided 2026-12-03 | 3.2 lifts the motion bans: text effects, count-ups, looping ambient motion, parallax and tilt are allowed. Supersedes the Phase 11 home-motion row. Scroll-jacking, blocked navigation, custom cursors, layout-shift animation and missing reduced-motion paths stay banned (6.6) |
| Visual bans unchanged | superseded 2026-12-03 | Replaced by the 3.3 design-freedom decision below |
| Design freedom | decided 2026-12-03 | 3.3 removes every visual restriction: gradients, glass, neon, 3D, shadows, emoji, any type, colour, radius, layout and motion are allowed. Supersedes the Phase 11 bento/no-shadow row and every "never/do not" visual line in this file. Only 1.3.1 remains binding |
| Rule priority | decided 2026-12-04 | 3.4 ranks the remaining rules: privacy 1 (including secrets and real private data inside mockups), honesty 2, accessibility and motion safety 3 as technical gates, every UI/UX choice free 4. A lower rank always wins; rank 4 never blocks a request |
| Phase 11 - no chart | historical 2026-11-28 | PROFILE numbers do not form a series, so the home build draws no chart and no count-up. The count-up half is superseded by 3.2; the chart half is now a content rule, not a style ban: any real series may be charted (25.13, 25.14) |
| Home cover status | decided 2026-12-02 | The availability line moves out of `src/lib/home.ts` into a `SiteStatus` row and is edited at `/admin/status` (17.1, 25.4); tone maps to `--link` / `--success` / `--muted-foreground` |
| Home cover lamp | decided 2026-12-02 | Pulse repeats (`--animate-signal` 1.8s infinite, 250ms delay) instead of running once; core is 6px inside the 12px ring so it lands on whole pixels; a focus-only pause button covers WCAG 2.2.2 |
| Home cover seal | decided 2026-12-02 | The `KC` initials seal is removed and the header corner is left empty; initials duplicated the `h1`, the blue square read as a period, and the registration ticks and clock tried afterwards added an object the band did not need |
| Phase 4 â€” `/projects` | new | Page header (7.1), then filter bar (7.8), then ruled rows (15.1) with index, tool tags and arrow action. Filter bar renders only when 6+ projects; the count label reads `N projects`; all rows are in the HTML and hidden client-side on filter; no animation (superseded: 7.8 allows a 150-200ms fade from 3.2) |
| Phase 4 â€” `/projects/[slug]` | new | Breadcrumb (9.6), meta row (Type, Tools, Status, Links), sections in 15.2 order; null sections omitted except Result |
| Phase 4 â€” project data | decided | `src/lib/projects.ts` owns data and copy; fields can be `null` until filled; results read "No measured result yet." until real |
| Phase 4 â€” 404 | new | Custom `src/app/not-found.tsx` per 18.1 |
| Phase 4 â€” links on project pages | decided | External links (e.g. dev site live link) use `ArrowUpRight` 16px + `rel="noopener noreferrer"` |
| Phase 8 â€” blog nav | decided | Blog sits between Projects and Experience in `site.ts` now that `/blog` exists |
| Experience and education data | decided | Single source in `src/lib/profile.ts`; `src/lib/timeline.ts` removed |
| `theme-color` meta | resolved 2026-11-25 | `viewport` media-scoped light/dark values from `src/lib/brand-colors.ts`; `ThemeColorSync` reads `--background` after mount and on theme change |
| Focus after route change | resolved 2026-11-25 | `RouteFocus` focuses `#main` after client navigation, skipping first load and hash navigation |
| Prisma version mismatch | resolved 2026-11-25 | `prisma` + `@prisma/client` both 7.10.1 (match); `@prisma/adapter-neon` for the app client (Vercel + Neon) |
| Phase 6 â€” Prisma database (Neon) | new | `prisma/schema.prisma` (Project, Post, Testimonial, Message); `prisma/migrations/20261125044150_init/migration.sql` applied with `npx prisma migrate dev --name init`; `src/lib/db.ts` (server-only singleton, `@prisma/adapter-neon` + pooled `DATABASE_URL`); `src/lib/data/*.ts` read functions (public pages read published rows only); `prisma/seed.ts` (idempotent upsert by slug, never deletes) |
| Phase 6 â€” /projects from the DB | new | `/projects`, `/projects/[slug]` and the home featured projects read from the DB; static with `revalidate = 300` and `generateStaticParams`; read-only comparison vs `src/lib/projects.ts`: identical rows |
| Phase 6 â€” /contact saves messages | new | Server Action saves each message to the `Message` table (failed save doesn't block the email; failed email doesn't lose the saved message); privacy note updated in `src/components/contact/contact-form.tsx` |
| Phase 6 â€” Vercel setup | added 2026-11-25 | Vercel env: `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED` (direct); `prisma.config.ts` reads `DATABASE_URL_UNPOOLED`; `prebuild` runs `prisma generate`; `src/generated/` gitignored |
| Vitest setup | added 2026-11-24 | `vitest.config.ts`, `vitest run` script, schema tests in `src/lib/schemas/contact.test.ts` (12 passing) |
| Phase 5 â€” /contact | new | /contact + ContactForm (src/components/contact/contact-form.tsx): per 14, labels above fields, 44px inputs, errors via ria-describedby + live region, focus to first invalid field, sending/success/failure states; honeypot hidden from people and AT; CONTACT_FROM is Resend default test sender (verified domain required before sending to anyone else) |
| Contact page rebuild | decided 2026-12-10 | Owner-supplied mock rebuilt in the site system per 14.6; email card and 24-48h claim removed (privacy 1, honesty 2), mode control uses buttons, intro windows are preferences only; interaction fix: RHF `setFocus` replaces local refs that blocked field registration |
| Home action group (Â§8.5) | decided | Button scale rebuilt, single focus ring, hero action group + closing CTA applied, new Â§8.5 |
| Phase 7 â€” auth | new | `next-auth@beta` 5.0.0-beta.32: GitHub OAuth allow-listed on `ADMIN_GITHUB_ID`, JWT sessions, no adapter; `pages.signIn` and `pages.error` point to `/admin/signin`; `trustHost: true` because the site sits behind Vercel's trusted proxy; Next 16 `src/proxy.ts` (renamed from middleware) redirects logged-out `/admin/*`, and every admin Server Action/data function also calls `requireAdmin()` |
| Phase 7 â€” admin shell | new | second root layout `src/app/admin/layout.tsx` (includes `<html>`/`<body>`), no public header/footer, `noindex`; header shows the signed-in GitHub name and sign out; top tabs are Projects, Posts, Testimonials, Messages; the sign-in page renders alone, without admin chrome |
| Phase 7 â€” route groups | new | public routes moved under `src/app/(public)/`; URLs unchanged; that layout owns `<html>/<body>` and a 5-minute revalidate because the nav queries the database; `globalNotFound` experimental flag + `src/app/global-not-found.tsx` are required by multiple root layouts |
| Phase 7 â€” CRUD | new | shared Zod schemas `src/lib/schemas/admin.ts`; Server Actions `src/lib/actions/admin.ts`; admin reads `src/lib/data/admin.ts`; delete uses a native `<dialog>` that names the item; `published` flags control public visibility |
| Phase 7 â€” testimonial visibility | decided | `/testimonials` exists but is unlinked and `noindex` until at least one published testimonial with consent; header and mobile nav add the entry conditionally; testimonial mutations revalidate `"/", "layout"` |
| Phase 8 â€” MDX pipeline | new | `@mdx-js/mdx` 3.1.1 `evaluate()` in `src/lib/blog/render-mdx.tsx`; `remark-gfm` 4 for tables and footnotes; `guardMdx` rejects imports/exports, raw HTML, unknown JSX, h1 and child expressions; h2-h4 ids via `rehypeHeadingIds`; fixed components `DataTable`, `BarChart`, `LineChart` |
| Phase 8 â€” charts | new | Static server components: `BarChart` (HTML/CSS bars) and `LineChart` (SVG, 1-3 series with solid/dashed/dotted lines and circle/square/triangle markers); colors from `--chart-1` to `--chart-3`; hidden data table for screen readers; draw-in animation deferred to Phase 9 |
| Phase 8 â€” code blocks | new | Hand-written SQL/Python tokenizer in `src/lib/blog/highlight.ts`; keyword `--link`, comment `--muted-foreground`, string `--chart-3`, plain `--foreground`; no copy button; unknown languages render plain |
| Phase 8 â€” contrast | measured 2026-11-25 | Syntax on `--muted`: keyword 5.82 light / 8.94 dark, comment 6.00 / 7.24, string 4.65 / 11.00, plain 15.26 / 14.58. Dark `chart-4` `#A78BFA` on background 7.00, card 6.66, muted 6.28 |
| Phase 8 â€” title template | resolved 2026-11-25 | Page-level titles no longer include `| Koushik C`; the public layout template adds it once. `global-not-found` keeps its own full title because it has no public layout |
| Phase 8 â€” admin preview | new | `/admin/posts/[id]/preview` is admin-only and `noindex`; `savePost` runs `validateMdx`, which compiles with the same guard, GFM and heading-id plugins before writing; preview links on the posts table and edit page |
| Phase 8 - sample draft | historical, not present | The 2026-11-25 unpublished `sample-tables-code-charts` fixture depended on `prisma/sample-post.mdx`; no `.mdx` file exists in the current repository and `prisma/seed.ts` creates no Post rows |
| Phase 9 - 404 landmark | resolved 2026-11-25 | `src/app/(public)/not-found.tsx` renders a div; the public layout owns the only `<main id="main">` |
| Phase 9 - reveal | new | `src/lib/motion.ts` (12px, 300ms, 60ms stagger, 3 concurrent) and `src/components/motion/reveal.tsx`; only blocks below the fold are armed, focus reveals an armed block, reduced motion and no-JS keep the final state |
| Phase 9 - selected work (retired 2026-12-02) | historical | `src/components/motion/selected-work-motion.tsx` dynamically imported GSAP + ScrollTrigger on the home page only; two rows, 60ms stagger, `gsap.matchMedia` reverted under reduced motion, no pinning. GSAP was uninstalled in Phase 3 cleanup (2026-12-25) |
| Phase 9 - inner pages | new | About Experience/Education/Skills, Experience timeline and Blog list use `Reveal`; the Projects index and every page header stay instant |
| Phase 9 - reading progress | new | `src/components/blog/reading-progress.tsx`, public `/blog/[slug]` only; 2px `--link`; `useReducedMotion` bypasses the spring |
| Phase 9 - chart draw-in | new | `src/components/blog/chart-draw-in.tsx`: one 400ms clip per chart, bars upward and lines left-to-right, only below the fold; reduced motion and no-JS show the complete chart; the admin preview passes `animateCharts: false` so `/admin` stays static |
| Phase 9 - reduced motion/no-JS | verified 2026-11-25 | Code audit: Reveal, SelectedWorkMotion, ReadingProgress and ChartDrawIn each have a reduced-motion path; all motion styles are applied after mount, so the server HTML and no-JS view are complete. Lenis already stops under reduced motion; the global CSS rule collapses CSS transitions and sheet animations |
| Phase 10 - site URL and metadata | new | `src/lib/site-url.ts` (NEXT_PUBLIC_SITE_URL -> VERCEL_PROJECT_PRODUCTION_URL -> localhost) and `src/lib/seo.ts` (`createPageMetadata`, 160-char truncation, Person JSON-LD); every public page has a canonical, OG and Twitter object |
| Phase 10 - crawl files | new | `src/app/sitemap.ts` (static pages, published projects/posts, testimonials only when published; ISR 300 plus admin revalidation) and `src/app/robots.ts` (allow public, disallow admin/api, disallow all on Vercel preview) |
| Phase 10 - social card | new | `src/lib/og.tsx` shared 1200x630 card; Source Serif 4 SemiBold TTF under `src/assets/og/`; stable route handlers at `/opengraph-image` and `/twitter-image` (page-level metadata replaces the parent `openGraph` object, so hashed file-convention images would vanish on nested pages); `brand-colors.ts` mirrors the light tokens because Satori cannot read CSS variables |
| Phase 10 - favicon, theme color, analytics | new | `src/app/icon.svg` replaces the default favicon; `viewport` + `ThemeColorSync`; `@vercel/analytics/next` on the public layout only |
| Phase 10 - resume | decided | `RESUME_URL` optional; both CTAs and their dividers are hidden when unset. The PDF stays gitignored and is never linked from a deploy that cannot serve it |
| Phase 10 - MDX links | decided | `safeHref` rejects `mailto:` and `tel:`; only root-relative, hash and http(s) links render |
| Phase 10 - Lighthouse | pending | Manual Chrome run on the deployed URL; not run yet, so 19.2 is unverified |
| Home 2.0 - working paper board | decided 2026-12-02 | Section 25 rewritten for the built board: identity 7 + current 5 + proof ledger 12, project pair 7/5, GitHub row, toolkit, record and the ink contact card; `src/lib/identity.ts` removed in favour of `src/lib/home.ts` |
| Home 2.0 - ink contact card | decided 2026-12-02 | The current build's only `--primary` surface on `/`; dark mode inverts it to light paper; `[--ring:var(--primary-foreground)]` keeps the focus ring visible on the fill (25.11) |
| Home 2.0 - derived stage notes | decided 2026-12-02 | FileFlow's four 11px stage notes are restatements of the published summary; n8n keeps verbatim stage names with no notes (25.7) |
| Home 2.2 - proof ledger | decided 2026-12-02 | Four record entries replace the plain number row: index, category, larger number, 12px fact label and one evidence rail per fact (25.6). The rails restate the fact; the current build draws no chart |
| Home 3.0 - FileFlow card | decided 2026-12-03 | FileFlow gets a four-cell spec rail and a two-phase flow with icon nodes, a 1px rail and a muted chevron; n8n keeps the generic card and vertical list (25.7). The mechanics are restatements of the published summary, not metrics |
| Home 3.1 - project plates | decided 2026-12-03 | Both cards share a two-line meta band and a `Fig. 01`/`Fig. 02` figure plate. FileFlow enlarges the two-phase flow and turns the spec rail into a ruled sheet; n8n gains a three-node data path and an icon pipeline (25.7). Copy, grid spans and content stay unchanged |
| Phase 9 - selected work | retired 2026-12-02 | The GSAP home reveal was removed with Home 2.0; `/` uses `Reveal` only (25.12) |
| About cover - GitHub card | decided 2026-12-10 | The owner-supplied revision adds a "GitHub & technical skills" card header with a real profile link, a blue-only "Commit & QA cadence" illustration (labelled, no counts), signal-blue marker/CTA/`KC` badge and rounded skill pills. Geist, Material Symbols, Power BI, "Active repo" and the invented per-cell counts are rejected (1.3.1 ranks 2-3) |
| About 03 - education record | decided 2026-12-10 | The owner asked for the Aura Skill exploration "as it is" after the first structural pass, so About 03 now carries the mock's full interaction set: editorial opener with filter pills, bento/timeline switch, copy-to-clipboard actions, per-card detail accordions and an expandable language register. The structure stays bento-first (MBA spine card, BBA and HDCA half cards, languages side register) and the timeline is a view of the same cards. Honesty corrections survive: the invented focus-area list becomes PROFILE.md's "Business Analytics (primary), Marketing (secondary)", the invented "academic format" tile becomes the published stage, and the CGPA bar plus the 4-of-5 language segments are gone. Native buttons, `aria-pressed`/`aria-expanded`, `inert` closed panels and the global reduced-motion path carry the interaction |
| Projects index - filter dock bento | decided 2026-12-10 | The owner supplied a projects-page HTML design and asked for it in the project page. `/projects` now opens with the editorial masthead and an interactive stack dock (one 56px button per published tool, `All` in the header, a live spec line and `visible/total`). Below it, FileFlow is a 5/7 split with a three-view sample workbench; n8n is full width with a five-stage inspector; the earlier portfolio is a 6/6 split with a decorative grid. The mock's top bar, ⌘K palette and explanation modals are not rebuilt: the site header and the existing `/projects/[slug]` routes already cover navigation. Invented scores, counts and timings are dropped; every sample panel is labelled synthetic or illustrative (rank 2) |
| Projects index - tool marks | decided 2026-12-10 | Six inline SVG marks (Python, n8n, Ollama, Sheets, HTML, Tailwind) live in `tool-icon.tsx`; no icon package was added. Each drawing reads `--tool-a/b/c`, set per tool in `globals.css` from the existing `--link`, `--warning`, `--success` and `--foreground` tokens, so both themes follow without a second palette. The marks are decorative and always sit beside the tool's text label. Database tool names are normalised in `src/lib/project-tools.ts` ("Google Sheets" → Sheets, "Tailwind CSS" → Tailwind) and an unknown tool falls back to a neutral dot mark |
| FileFlow explanation page | decided 2026-12-10 | The owner supplied a full FileFlow explanation page and asked for it inside the project route. `/projects/fileflow` now renders `fileflow-case-study.tsx`: hero with four spec tiles and an honest record line, before/after flow with a duplicate-highlight toggle, five-step inspector with a code sketch and sample output, reliability and module cards, and a next-project strip derived from `sortOrder`. Every other slug keeps `project-detail.tsx` (15.2). The site header, breadcrumb and footer stay; the mock's own header, nav, theme toggle, back link and footer are not duplicated (rank 4 vs the existing navigation). Honesty corrections (rank 2): "Python 3.12" is just "Python", the "Verified" badge is the database status, run counts and file sizes are gone (type tags instead), every panel is labelled synthetic or illustrative, and the page states "No measured result yet." The mock's dark-first palette maps to the existing tokens (canvas, surface, hairline, success, warning, link); no third palette or new font was added |
| n8n explanation page | decided 2026-12-10 | The owner supplied the matching n8n explanation page and asked for it too. `/projects/n8n-ai-career-platform` renders `n8n-case-study.tsx`: hero and four spec tiles, an honest "One run, five stages" band with a qualitative before/after card, a five-node workflow whose WAI-ARIA tabs drive a payload inspector, a labelled sample scorer and sheet preview, three architecture notes, and a previous/next strip. The site header, breadcrumb and footer stay; the mock's own header, nav, theme toggle and footer are not duplicated. Honesty corrections (rank 2): the measured-impact numbers (95% time saved, $0, 1.4s, 0 dupes), run counts (50 scraped, 11 dupes, 39 scored, 14 logged), "Row #148", "Production Daily Run", "Llama 3.1", the 0–100 threshold and the priced API claim are gone; the scorer and sheet are labelled synthetic, the payloads are labelled sketches, and the page states "No measured result yet." The shared `project-nav.tsx` now takes previous and next from the published order; FileFlow falls back to "All projects" |

### 21.1 Recorded arbitrary values

These are the non-scale values currently in the built components. They are approved by eye.
Scale-aligned arbitrary values (`leading-[1.05]`, `leading-[1.15]`, `tracking-[-0.02em]`,
`tracking-[-0.015em]`) are the type scale from 3.2, not exceptions.

| Value | Where used |
|---|---|
| `text-[0.6875rem]` (11px) | mono labels and tags, chart labels, code language label |
| `text-[0.625rem]` (10px) | admin status badges, hero indices, practical band and current-post labels |
| `w-[calc(100%-2rem)]` | admin delete dialog on small screens |
| `tracking-[0.16em]` | section openers, header role label, hero eyebrow, code language label |
| `tracking-[0.14em]` | facts ledger, skill labels, experience dates, project tags, chart labels |
| `max-w-[62ch]` | hero summary, section intros, project summaries, experience bullets |
| `lg:h-[4.5rem]` (72px) | header at desktop |
| `data-[side=right]:w-[85%]` | mobile sheet width |
| `z-[100]` | skip link |
| `top-[0.7em]` | designed list bullet position, including MDX lists |
| `before:content-['']` | designed list bullet pseudo-element |
| `duration-[250ms]` | sheet slide |
| `text-[0.8rem]` | small button size |
| `text-[0.8125rem]` (13px) | mobile sheet location line, captions, code block on mobile |
| `text-[2rem]` (32px) | article h2 (16.1) |
| `rounded-[2px]` | inline code radius |
| `min-w-[40rem]` | line chart horizontal scroll |
| `grid-cols-[3rem_1fr]` | bar chart y-axis column |
| `text-[12px]` | line chart SVG tick and category labels |
| `text-[11px]` | chart axis titles |
| `rounded-[min(var(--radius-md),10px)]` | xs and icon-xs button radius |
| `rounded-[min(var(--radius-md),12px)]` | sm and icon-sm button radius |
| `supports-[backdrop-filter]` | header background fallback |
| `text-[clamp(3.4rem,8vw,7rem)]` | home hero h1 (25.4) |
| `text-[clamp(1.95rem,3.5vw,3rem)]` | home hero statement (25.4) |
| `rounded-2xl` (10.8px) | home bento card, section 25.2 |
| `text-[1.125rem]` (18px) | hero target-role names |
| `text-[1.75rem]` (28px) | hero proof numbers below `sm` |
| `text-[2.75rem]` (44px) | hero proof numbers from `sm` |
| `text-[3rem]` (48px) | hero proof numbers from `lg` |
| `text-[3.5rem]` (56px) | hero proof numbers from `xl` |
| `text-[0.9375rem]` (15px) | home summary and section intros below `sm` |
| `text-[0.875rem]` (14px) | project summaries |
| `text-[0.75rem]` (12px) | pipeline stage names, record organization lines |
| `max-w-[24ch]` | hero statement |
| `text-[36px]` / `md:text-[44px]` / `lg:text-[52px]` | About cover h1 (2026-12-10) |
| `max-w-[16ch]` | About cover h1 (2026-12-10) |
| `max-w-[58ch]` | hero summary, section intros |
| `max-w-[52ch]` | hero background-row value |
| `var(--highlight)` | hand-drawn highlighter ink, both themes |
| `max-w-[54ch]` | project summaries, contact line |
| `max-w-[30ch]` | project footer detail |
| `grid-cols-[2rem_1fr]` | n8n pipeline rows (25.7) |
| `top-[18px]`, `left/right-[16.67%]` | n8n data-path rail and chevrons (25.7) |
| `top-6`, `left/right-[25%]`, `top-[68px]` | FileFlow phase rail and pass handoff (25.7) |
| `max-w-[18ch]` | FileFlow stage notes (25.7) |
| `min-[360px]:` | toolkit stack values step up at 360px |
| `min-h-7` (28px) | toolkit chips |
| `[--ring:var(--primary-foreground)]` | contact card focus ring |
| `z-index: -10` + `data-site-background` | fixed Grainient page surface (`site-background.tsx`), above the body gradient and below content (2.9) |
| `dpr 1.25`, 30fps | Grainient page surface (2.9) |
| `angle 112`, mirrored Grainient hex ramps | theme presets in `src/lib/background-presets.ts` (2.9) |
| `grid-cols-[minmax(0,1fr)_auto]` | FileFlow sample row, name and result (15.1) |
| `tracking-[0.08em]` | "Sample run · synthetic names" label (15.1) |
| `tracking-[0.12em]` | FileFlow spec chips (15.1) |

---

## 22. Phase checklists

### 22.1 Every phase

- [ ] Read `AGENTS.md`, `PROFILE.md` and this file first
- [ ] Copy written and approved before code, using only `PROFILE.md` facts
- [ ] Any tokens, colours, fonts, radii, shadows and effects the design needs (reuse tokens where sensible)
- [ ] Server Components by default, client components only where needed
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all clean
- [ ] Both themes checked
- [ ] Keyboard pass and reduced-motion pass done
- [ ] Plain-words description at 375px and 1280px reported
- [ ] This file updated if a rule changed, and section 21 updated
- [ ] Nothing committed by the agent. The developer commits after review

### 22.2 Phase 3 (About, Experience)

- [ ] Page header pattern (7.1) on both pages
- [ ] Timeline pattern (7.2) with MBA, BBA, HDCA and both roles (ObjectWays, Altruist)
- [ ] Key-value rows (7.3) for skills, languages and location
- [ ] Resume download as a tertiary action with the file type named
- [ ] No testimonials page, no invented backstory

### 22.3 Phase 4 (Projects)

- [ ] Index with filter bar and ruled rows
- [ ] Detail template with the section order in 15.2
- [ ] Table and chart rules ready (13.1, 13.2) if any analysis is added

### 22.4 Phase 5 (Contact)

- [ ] Form pattern (14), shared Zod schema, honeypot, rate limit
- [ ] Status tokens added and measured for contrast

### 22.5 Phases 6 to 8 (Data, admin, blog)

- [x] Admin shell (17) separate from the public shell
- [x] MDX component set mapped to section 16
- [x] No admin imports in public pages
- [x] `/blog` and `/blog/[slug]` read published rows with a date; drafts return 404
- [x] Code, table and chart components follow 13.1, 13.2 and 13.4
- [x] MDX guard rejects imports/exports, raw HTML, h1 and unknown components
- [x] Admin preview is admin-only and `noindex`

### 22.6 Phase 9 (Animation)

- [x] Only the motion allowed in 6.5
- [x] Reduced-motion render verified for every animated element
- [x] No layout shift introduced

### 22.7 Phase 10 (Launch)

- [x] Metadata, sitemap, robots, social image
- [ ] Lighthouse targets met (19.2) - manual Chrome run on the deployed URL; not run yet
- [ ] Every nav link resolves, no TODO text left, no placeholder content
- [x] Phone number and email absent from the repository and pages

### 22.8 Home 2.0 (the working paper)

- [x] Section 25 rewritten and 1.3, 3.2, 5.6, 5.7, 5.9, 6.5, 19.3, 21 and 21.1 updated
- [x] Current home cards use no shadow, ring or gradient (allowed now, still the current build)
- [x] Rows total 12 at 1280px; no orphan card at any step
- [x] Proof numbers, chips and project stages trace to PROFILE lines
- [x] No GSAP on `/`; reduced motion and no-JS show the final state
- [x] No email, mailto or phone number in the home tree
- [x] 320, 375, 768, 1024, 1280 and 1920 checked in both themes

---

## 23. Prompt snippets for the agent

Paste these into OpenCode when needed.

**Sync check**

```text
DESIGN.md changed. Re-read it. Verify that src/app/globals.css matches every hex value and
size in the tables. List any mismatch in words, fix the code, and do not touch anything else.
```

**Design review without screenshots**

```text
Review the page against the ranked rules in DESIGN.md 1.3.1 (privacy 1, honesty 2, accessibility
and motion safety 3) and the accessibility rules in section 11. Then compare it with the
current-build descriptions in sections 2 to 7 and list any deviation in words. Describe the page at
375px and 1280px in plain words. Do not change anything yet.
```

**Reject a conflicting skill suggestion**

```text
A design skill suggested something that conflicts with the ranked rules in DESIGN.md 1.3.1
(privacy 1, honesty 2, accessibility and motion safety 3). Keep the higher-ranked rule, name its
rank, and offer a design that still looks good. Rank 4 never conflicts.
```

**Fix a visual problem**

```text
This is not working visually: <describe the problem>. DESIGN.md rank 4 allows any style, so solve it
with whatever layout, colour, type, motion or effect reads best. Report the changed files and a
plain-words description of the result.
```

---

## 24. Changelog

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-11-23 | Initial design system from Phase 1 |
| 1.1 | 2026-11-23 | Added page composition rules for the home page redesign |
| 2.0 | 2026-11-23 | Full rewrite: measured contrast, inner page patterns, data presentation, forms, case studies, blog, admin, states, SEO, voice, checklists, prompts |
| 2.1 | 2026-11-23 | Added section 2.8 color rationale with sources and chart-safety method; logged the dark chart-4 issue |
| 2.2 | 2026-11-24 | Synced the type scale, section padding, grid and ledger breakpoints, tag spacing and home structure to the built home page; added `--primary-hover`; logged the Phase 2.5 items in section 21 |
| 2.3 | 2026-11-24 | Header revision: availability line, Contact primary action, hover underline, richer mobile sheet with identity header and footer; Contact moved from the nav row to the action |
| 2.4 | 2026-11-24 | Home hero action group (Â§8.5): one wrapped row with primary + outline + ruled tertiary, Button scale rebuilt (xs 28 / sm 36 / default 44 / lg 48) and duplicate focus ring removed |
| 2.5 | 2026-11-25 | Phase 8: blog index and article pages, MDX pipeline and guard, DataTable/BarChart/LineChart, SQL/Python code blocks, admin preview, temporary sample draft (fixture not retained); dark chart-4 synced to #A78BFA |
| 2.6 | 2026-11-25 | Phase 9: shared Motion reveal, home GSAP ScrollTrigger rows, inner-page reveals, reading progress, chart draw-in, reduced-motion and no-JS rules; 404 landmark fixed |
| 2.7 | 2026-11-25 | Phase 10: site URL and metadata helper, canonicals, OG/Twitter images, sitemap/robots, Person JSON-LD, favicon, theme-color sync, public-only analytics, conditional resume CTA, route focus, launch runbook; Lighthouse not run |
| 2.8 | 2026-11-28 | Phase 11: home bento / data-room direction (section 25), home h1 40/48/56, hairline card primitive, single-anchor project cards, terminal, record, toolkit chips, contact card, GSAP removed from home; 1.3, 5.3, 5.6, 5.7, 5.9, 6.5, 15.1, 19.3, 21 and 21.1 updated |
| 2.9 | 2026-12-02 | Home 2.0, "the working paper": section 25 rewritten for the built board (identity, current, proof ledger, project pair, GitHub row, toolkit, record, ink contact card); one solid `--primary` surface sanctioned in 1.3; new type steps in 3.2; `src/lib/identity.ts` replaced by `src/lib/home.ts`; GSAP home reveal retired |
| 3.0 | 2026-12-03 | Home 3.0: FileFlow project card rebuilt as a spec rail plus a two-phase icon flow; generic n8n card unchanged; 21.1, 25.7, 25.13 and 25.15 updated |
| 3.1 | 2026-12-03 | Home 3.1: both project cards rebuilt around a shared two-line meta band and figure plate; FileFlow flow and spec sheet enlarged, n8n data path and icon pipeline added; 21.1 and 25.7 updated |
| 3.2 | 2026-12-03 | Animation allowed site-wide: 1.3 no longer bans looping motion or tilt, 6.1 gains durations, 6.5 is rewritten as the allowed list, 6.6 keeps only usability hazards, 6.7 raises the budget to six; 19.3, 25.12, 25.14, 7.8, 18.1, 25.6 updated. Visual bans (gradients, neon, glass, card shadows) unchanged |
| 3.3 | 2026-12-03 | All visual restrictions removed. 1.3 becomes design freedom plus four safety rules (1.3.1); 0.2/0.4, 2.5, 2.6, 2.8, 3.1, 3.3, 5.3, 5.4, 7.10, 8.1/8.2/8.5, 9.4/9.7, 10.1/10.2/10.3, 12.1, 13.1/13.2/13.4/13.5, 15.1/15.5, 16.5, 20, 21, 22, 23, 25.1/25.2/25.4/25.7/25.12 rewritten. Gradients, glass, neon, 3D, shadows, emoji, any type and any colour are allowed. Only privacy, secrets, honesty and accessibility remain binding |
| 3.4 | 2026-12-04 | Rule priority: privacy becomes rank 1 (including secrets and real private data inside screenshots, dashboards, chat mockups and sample rows), honesty rank 2, accessibility and motion safety rank 3 as technical gates, and every other UI/UX choice rank 4 and free. 1.3.1, 0.1/0.2/0.4, 6.6 and the review prompts rewritten; the flat "four safety rules" wording is retired |
| 3.5 | 2026-12-05 | Grainient page surface replaces the CSS drifting highlights: mirrored six-stop light/dark palettes in `src/lib/background-presets.ts`, fixed decorative canvas in the public layout, 30fps/DPR 1.25 cap, live reduced-motion path and WebGL-loss fallback. Added 2.9, 6.5 and 21.1 notes; re-measured 2.4, deepened light `--success`/`--warning`/`--input` for the moving surface; body `surface-sheen` tokens and the `surface-drift` keyframes removed |
| 3.6 | 2026-12-07 | Home 3.6 rebuilds the cover as a copy-led two-column hero: name and statement lead at display scale on the left, the lanyard becomes a right-hand artifact with the current post printed beneath it, the pill target roles become a numbered serif row, the marker block becomes an italic underlined phrase, and the practical facts plus proof ledger become flat ruled bands. The artifact gains a product-display stage with a glow, grid and object annotations; the SVG fallback now matches the 3D card. Source Serif 4 gains italic; `hero-meta.tsx` added; `hero-highlight` CSS removed. 3.2, 5.6, 25.2–25.6, 25.13 and 25.15 updated |
| 3.7 | 2026-12-07 | Home 3.7 sharpens the hero copy without changing a fact: the italic underline becomes one hand-drawn `MarkerText` highlighter stroke (stored Kokonut snippet, no new dependency, `--highlight` token for both themes); the summary splits at its published sentence break into a lead and a ruled `Background` row; target roles become a stacked ruled ledger below `xl` and three divided cells from `xl`, at 18px so "Business Analyst" stays on one line. 21.1, 25.4, 25.13 and 25.15 updated |
| 3.8 | 2026-12-07 | Home 3.8 rebuilds the proof ledger as a live record plate: a header legend plus `04 records`, four colour-keyed channels, four bespoke diagrams (pipeline, volume range, service ring, degree span), a 72px plotting grid, six reduced-motion-safe loops, a pause control, and a fine-pointer spotlight plus border glow adapted from the MagicBento idea without its dependency, demo content or clickable-card semantics. 25.6 and the type scale updated |
| 3.9 | 2026-12-07 | Home 3.9 is a colour audit of the record plate. `--chart-*` is no longer used there: those tokens separate series in a legend and swap role between themes, so the four cells changed identity on a theme flip. New `--record-1..4` OKLCH tokens fix one hue per evidence type in both themes (muted blue, brass, teal, warm stone), the ochre moves from 0.58 to 0.62 L so it reads as brass rather than brown on cream, the near-black navy becomes a 0.016-chroma stone, and the lavender is gone. The 2px accent stripes become 1px rules, the ring becomes four equal quarters with an annulus mask instead of an opaque disc, and every hue clears 3:1 as a graphic. The three horizontal rails that read as the same drawing are gone: the volume fact becomes a semicircular gauge with a sweeping needle, the academic fact becomes a vertical ruler that draws downward with a falling year marker, the pipeline fires its nodes in sequence, and the ring gains an orbiting marker so its rotation is legible. 25.6 updated |
| 3.10 | 2026-12-07 | Home 3.10 tried a dark "instrument console" for the proof ledger: a fixed navy plate, a featured vertical pipeline and three stacked channels. Reviewed at 1280 in both themes and rejected — the panel was twice the height of the facts it carried and its fixed surface fought the warm page. Never shipped; its tokens, keyframes and CSS were removed with 3.11 |
| 3.11 | 2026-12-07 | Home 3.11 replaces the record plate with one compact, theme-native strip: a 3/12 title block and four fact columns separated by `gap-px` hairlines, 2×2 below `xl` and 4 across from `xl`. The strip is 220px tall at 1280, 384px at 1024 and 481px at 375, down from 815–1248px. The deep navy surface, plotting grid, spotlight, pause control and all six loops are gone. Accents are the existing `--record-1..4` tokens, mapped into Tailwind as `--color-record-*`. 25.6 rewritten |
| 3.12 | 2026-12-07 | Home 3.12 replaces the 3.11 strip with the free Stitch result. Stitch was given only the canvas (1280×400), the two page backgrounds (#f4f0e6 / #070a12) and the four facts, then allowed to choose the layout. The result is a serif heading over a hairline and four equal cards with one figure, one label and one small drawing each: five pipeline dots, a segmented 30–100+ range bar, four service pills, and a 76.4% CGPA track. The light and dark screens supply the exact card, border, ink, label and marker colours, now theme tokens `--glance-*` and Tailwind colours. The section is 400px at 1280, uses 2×2 cards below `xl`, and is static. The CGPA caption drops Stitch's `/10` because PROFILE.md does not state the scale. 25.6 rewritten |
| 3.13 | 2026-12-07 | Home 3.13 replaces the four-card strip with one merged Stitch plate. The owner chose "Crafted Editorial Ledger" and "Technical Specimen Sheet" and asked for a mingle; the build keeps the 5/7 identity + 2×2 proof split, spine, record stamp and per-fact accents from the first, and the tick rail, `Verified record` tag, `01 // Category` numbering, right-aligned annotations and crop marks from the second. A first build was 480px at 1280; after the owner's "looks soo big" review it was recomposed to 314px (332px at 1024) by moving the accent rule beside the figure, compacting cell padding, putting annotations on the header row and shrinking the figure to a 26–38px clamp. The `--glance-*` tokens are removed; the plate uses `--card`, `--border`, `--link` and `--record-1..4`. A `GlanceMotion` client island adds one entrance and a single-pass sheen. 25.6 rewritten |
| 3.14 | 2026-12-08 | Home 3.14 replaces the specimen plate with the owner's chosen Stitch merge: the navy identity block of "Ink Poster on Paper" with the evidence cluster of "Instrument Plate R3". The left column keeps the existing ledger copy (`01 / At a glance`, `Verified record`, `The short version.`, three ruled rows, `From the record`) printed on ink; the right column becomes one dominant pipeline card over three instrument cards, with registration crosses. The white card is gone: `.glance-plate` is a 76% card wash over the Grainient and `.glance-ink` is `--navy-900` / `--navy-800`. 328px at 1280, 782px at 375. Service names now print at every width. 25.6 rewritten |
| 3.15 | 2026-12-08 | Home 3.15 applies three owner review notes one at a time. The specimen tick rail above `Verified metrics` is deleted (class and usage). The dark-mode ink block moves from `--navy-800` to `--night-700` so it matches the right side's slate instead of reading as a bright blue panel. The pipeline track stops printing bare numerals: all five nodes are labelled `Search` / `Parse` / `Dedupe` / `Match` / `Log` from `PROFILE.md`, and the track becomes a `role="img"` so the stage list is announced once. No overlap at 1280, 768, 375 or 320; band is 329px at 1280. 25.6 updated |
| 3.16 | 2026-12-08 | Home 3.16 replaces the lanyard's generated face textures with the owner's own Stitch ID-card pair, rebuilt script-free in `scripts/lanyard-faces/` and rendered by Playwright to 1024 x 1440 PNGs. Front is porcelain `#F8FAFC` with an arch mask over a 1:1 portrait frame carrying the owner's square photo; back is deep navy `#070B14` with the summary, target roles, toolkit, printed URLs and a relocation footer. The mock's buttons, flip controls, copy controls, CDN scripts and page chrome are gone; the 3D card owns the flip and the die-cut slot, and the artwork keeps the top margin clear. `cardColor` and the static fallback move to `#f8fafc`. 25.4 updated |
| 3.17 | 2026-12-10 | About 03 adopts the owner-supplied Aura Skill education design in full: opener with filter pills and a bento/timeline switch, copy summaries, per-card accordions and an expandable language register on native buttons, with `edu-disclosure`/`edu-spine` in `globals.css`. Facts stay on PROFILE.md: the invented focus areas become Business Analytics (primary) / Marketing (secondary), the invented academic-format tile becomes the published stage, and the CGPA bar and 4-of-5 language segments are removed. 21 updated |
| 3.18 | 2026-12-15 | Admin adopts the owner-supplied mockups. `/admin/signin` becomes a split card with an always-dark information panel and a themed form panel; the signed-in header gains the theme toggle. `/admin/projects` becomes a workspace: live KPI strip, counted filters, search with `Ctrl/⌘K`, sort and grid/list switches, wireframe preview strips, order steppers, publish/featured switches wired to Server Actions and a confirming delete. 17.2 and 17.3 added |
| 3.19 | 2026-12-15 | Admin project editor adopts the owner-supplied studio mockup: page header with readiness bar, 8/4 card layout, status pills, tools chips, counted narrative fields, publish/featured switches, sort stepper and a live card preview. The mock's Markdown claim is dropped because those fields render as plain text; the preview reads form state, never stored content. 17.4 added |
| 3.20 | 2026-12-16 | `/admin/posts` adopts the owner-supplied posts mockup: KPI strip, counted status pills, search with `Ctrl/⌘K`, sort select, grid/list switch, and the wireframe empty state with template chips that prefill real MDX outlines. The mock's "Blog Sync" claim becomes an honest `Public blog` link, the fake sample tiles are labelled as illustration, and publishing is wired to a new `setPostPublished` action. 17.5 added |
| 3.21 | 2026-12-16 | The decorative table/bar/line tiles become a real analytics panel once posts exist: views per post, views per day and a recent-posts ledger, all from a new `PostView` table fed by a session-scoped beacon. The mock's 14,820 views, +18.4%, "Real-time" badge, "Peak 1,420/hr", avg read time and engagement percentage are dropped — none had a source. Reading time survives as a labelled 200 wpm estimate. 17.6 added |
| 3.22 | 2026-12-16 | The post editor adopts the owner-supplied "Interactive MDX Studio" mockup: 8/4 layout, step strip with required meter, slug that follows the title until edited, chip tag input, publish switch, live blog card preview, and a Write / Split Preview toggle with component insert pills. The split preview parses the source locally and renders literal-props snippets with the real DataTable/BarChart/LineChart components; the mock's 420 ms / 1.24M rows / +24% figures are not reproduced. 17.7 added |
| 3.23 | 2026-12-17 | `/admin/status` rebuilt from the owner-supplied Stitch screen as a two-column studio workspace: header Reset/Save, Card 01 counter, progress bar and four PROFILE.md-only quick-fill chips, Card 02 tone radio cards and visibility switch, sticky live home-cover preview with dot-grid backdrop, real `/` link and full-width Save, plus a polite toast. The mock's `koushikc.dev` domain, unsupported chip/preset claims, shell header and footer are omitted. 17.1 rewritten |

---

## 25. Home page, the working paper board

Status: built 2026-12-02 (Home 2.0), refined 2026-12-03 (Home 3.1), cover rebuilt 2026-12-07
(Home 3.6), at-a-glance plate merged from two Stitch screens and compacted 2026-12-07 (Home
3.13), rebuilt as the ink ledger 2026-12-08 (Home 3.14). This section describes the current home
board. It replaces the retired Phase 11 bento / data-room spec. Other pages may use a card board
too if it suits them.

### 25.1 The card board

The home page is the current card board: hairline cards separated by a 1px `--border` and 16px to
24px of space, with one filled `--primary` contact card at the end. That is the current build, not
a requirement. Shadows, rings, gradients, glass, colour fills and any other surface treatment are
allowed on `/` and everywhere else (3.3).

### 25.2 Card primitive

`BentoCard` and `CardLabel` in `src/components/home/bento-card.tsx`.

- Surface: `bg-card`, 1px `border-border`, `rounded-2xl` in the current build. Shadows, rings,
  gradients, glass and any fill are allowed.
- Padding 20px at 375, 24px at 768, 28px at 1280 (`p-5 md:p-6 xl:p-7`).
- One level of nesting only: a card may hold rows, lists, a figure and chips. A card never
  holds another card.
- The card is a `div`. When the whole card is a link it is an `a` with one accessible name and
  one focus ring. A linked card never contains another link or button.
- `rounded-2xl` resolves to 10.8px at `--radius` 6px in the current build. Any radius is allowed.
- Cards stretch to their grid row. Fixed pixel heights are allowed.
- Hover on a linked card moves the border to `--muted-foreground` and the title to `--link` in
  200ms in the current build. Lift, scale, shadow and tilt are allowed.
- `CardLabel` opens most cards: mono 11px uppercase label at the left, an optional two-digit
  index at the right, and a 1px rule beneath.

### 25.3 Board grid

- One column below 768px, twelve columns from 768px. The hero splits at 768 because the copy
  and the artifact need to read as one cover, not two stacked blocks.
- Hero: identity copy span 7, identity artifact span 5 from 768px; the practical band spans 12
  beneath both; the proof ledger spans 12 under that.
- Selected work: FileFlow span 7, n8n span 5, GitHub row span 12. At 768 the project pair splits
  the row and the GitHub row spans both.
- Record: experience span 7, education span 5. At 768 the two cards split the row.
- Toolkit span 12. Contact span 12.
- Gap 32px in the hero at 768px, 48px at 1280px; cards keep 16px/24px.
- Section rhythm: `py-14 sm:py-16 lg:py-20`; hero `pt-5 sm:pt-7 lg:pt-9` and `pb-12`.
- Section opener: `01 / Selected work` in the left margin (3 of 12 columns), heading and intro in
  columns 5 to 12, full-width 1px rule above. Numbers 01 to 04.

### 25.4 Identity copy

The hero is copy-led, not a card. The lanyard is the object; the words carry the cover.

- Header: a 1px rule under one wrapping row. At the left, `Profile` in mono 11px, 0.18em,
  `--foreground`, a `--border` slash and `2026` in `--muted-foreground`. The status line and lamp
  sit at the right from `sm`; below `sm` the lamp starts its own line. The lamp keeps the
  `--animate-signal` pulse, `motion-safe`, and the focus-revealed pause control from Home 2.0.
- `h1`: the name at 52px, growing through `clamp(3.4rem, 8vw, 7rem)` to 112px, weight 600,
  line-height 0.88, tracking -0.04em. One line at every width tested from 320px.
- Role line: `Data Analyst` in 17px sans `--foreground`, then `SQL · Excel · Python` and
  `MBA, Business Analytics` in mono 11px uppercase `--muted-foreground`. Parts are separated by
  1px `--border` rules that are `aria-hidden`; the line wraps.
- Statement, serif 31px, up to 48px through `clamp(1.95rem, 3.5vw, 3rem)`, capped at 24ch:
  `I turn raw data into clear business insight.` (derived from lines 20–22). The closing phrase is
  italic and carries one hand-drawn highlighter stroke from `MarkerText`/`Mark` (the stored
  `docs/snippets/text/marker-text.md` snippet, rebuilt in `src/components/ui/marker-text.tsx`).
  The mark is `aria-hidden`, the phrase stays real `<mark>` text, and the `--highlight` token keeps
  the ink warm in both themes. The sentence stays one paragraph for assistive tech.
- Summary from lines 19–24, 15px then 16px at `sm`, capped at 58ch, `text-pretty`. The two
  published sentences split at the sentence break: the current role stays the lead paragraph, and
  the academic background sits in a ruled `Background` row (10px mono label, 15px value) so a
  recruiter can scan role and credential separately.
- Target roles: the label in mono 10px, 0.16em, then the three roles from line 12 in a ruled
  ledger: each row is a 10px `--link` index and an 18px serif role. The list is stacked with
  hairlines below `xl` and becomes three divided cells from `xl`, matching the practical band and
  proof ledger. No pills and no chips.
- Actions: `View projects` (primary, `lg`, full width below `sm`) and `Contact` (outline, `lg`,
  full width below `sm`), then the resume tertiary link only when `RESUME_URL` is set.
- The current post moves out of the copy and under the artifact (25.5), so the left column ends
  on the actions and the right column carries the present-tense fact.
- Artifact stage: the card hangs from the header rule in a 475px display box from `lg`
  (410px on phones, 440px at `sm`, 465px at `md`). A soft radial glow and a 42px editorial grid
  sit behind it. From `sm`, `Object / 01 — ID` prints top-left and `Personal identity system`
  runs vertically top-right in mono 9px; both are `aria-hidden`. The strap is 0.5 long and still
  on phones, 0.42 with a light breeze from `sm`. The SVG fallback uses the same card width and
  strap start as the 3D card so hydration does not jump.
- Card faces: the 3D card paints two rendered textures, `public/lanyard/card-front.png` and
  `card-back.png`, both 1024 x 1440 from a 440 x 618.75 artwork. The pair is the owner's own
  Stitch ID-card design rebuilt script-free in `scripts/lanyard-faces/` (front.html / back.html,
  re-rendered with `npm run lanyard:render`), so the faces are artwork, not live DOM. Front:
  porcelain `#F8FAFC`, the top bar and ID tags, an arch mask over a 1:1 portrait frame carrying the
  owner's square photo, `Data Analyst / SQL / Python`, `Koushik C`, `Junior Analyst`, Karur and
  `AUG 2026 → PRESENT`. Back: deep navy `#070B14`, `OPEN TO ROLES`, the summary line, the three
  target roles, the four tools, the printed GitHub / LinkedIn / previous-portfolio URLs and the
  relocation footer. The card geometry cuts the die-cut slot and the artwork leaves the top margin
  clear, so the slot never crosses ink. No face carries buttons, copy controls or its own flip:
  the 3D card owns the flip, and both faces read as one physical object. Because the textures are
  canvases, page fonts do not apply inside the card; Syne 800, Inter and IBM Plex Mono exist only
  in the build-time face sources and are not bundled at runtime. The raw portrait stays gitignored;
  only the rendered PNGs ship.

### 25.5 Current post

The card under the lanyard is a record entry, not a second identity card.

- A 1px rule above, then one wrapping row: `Currently` in mono 10px `--muted-foreground` with a
  6px `--success` dot, and the full date range from `profile.ts` right-aligned in mono 10px
  tabular numbers.
- Role title, serif 22px, then the organization line in 13px `--muted-foreground`.
- One quiet action, `Full experience`, with a 16px `ArrowRight` that nudges 2px on hover; the
  target is 44px high and carries the global focus ring. The arrow is `aria-hidden`.
- The three duties and the quality loop are not repeated here; they stay in the Record section
  (25.10) and on `/experience`.

### 25.6 At a glance, the ink ledger

- Four facts only, each from one line: `5` stages (line 61), `30–100+` calls a day at Airtel Black
  (lines 46–48), `4` service lines (line 48), `7.64` MBA CGPA (line 70). Identity copy is
  `Junior Analyst at ObjectWays` (line 10), `MBA, Business Analytics` and `SQL · Excel · Python`
  (lines 27–28 and 69–70).
- The section is the owner's chosen merge of two Stitch screens in
  `projects/9757286514949987213`: "Ink Poster on Paper"
  (`screens/cdc9e831983b42348ef6463bd55e2edf`) supplies the navy identity block, and
  "Instrument Plate R3" (`screens/f205a07cd17e45e894fad4784361ede2`) supplies the dominant
  pipeline card over three instrument cards. The crafted render the build follows is
  "Ink Poster × Instrument Plate R3 (Crafted)" (`screens/03655f105b6e490f980e81b72dbaa18e`),
  attached to the project canvas at (2962, 7742). Neither mock's palette nor site chrome is
  copied: the build uses `--card`, `--border`, `--link`, `--record-1..4` and the two one-off
  surfaces below.
- The band is one record, not a white card on the page. `.glance-plate` is
  `color-mix(in oklab, var(--card) 76%, transparent)`, so the Grainient shows faintly through;
  1px `--border`, 18px radius, no shadow. The left block is `.glance-ink`: `--navy-900` in light
  and `--night-700` in dark, with fixed light text (`#fbf8f1` heading, `#ecedef` values,
  `#c9ced8` footer, `#d8dbe0` tag, `#a3a9b5` captions, `#c2d4ff` / `#9dbbff` accent). Dark mode
  matches the right side's dark slate so the two halves read as one surface.
- Grid: `5fr / 8fr` from `lg`; below `lg` the ink block stacks above the proof cluster. The ink
  block and the paper side share one top and bottom edge, so the band reads as a single plate.
- Height: 328px at 1280, 576px at 768 and 782px at 375 in the app's 1104px content column, with
  no horizontal overflow at 320.
- Left column, printed on ink: the `01 / At a glance` mono label in `#c2d4ff`, a
  `Verified record` hairline tag, the serif `The short version.` at
  `clamp(1.75rem, 2.8vw, 2.25rem)`, three ruled rows with mono `ROLE` / `DEGREE` / `STACK`
  captions, and the footer pinned to the bottom: a `From the record` stamp with a small
  `#9dbbff` target, then `Actual figures, not targets.` The employer row drops the
  `· Karur (on-site)` suffix to keep one line at 1024.
- Right column: a flush `Verified metrics` / `04 facts` header strip (no tick rail; the owner
  asked for the ruler line to go), then the dominant pipeline card and a row of three cards. Two
  hairline registration crosses mark the intersections of the three-card row.
- The pipeline card carries the only top-edge accent rule: `01 // Pipeline` on the left,
  `Search → Log` on the right, the figure `5` beside its label, and a five-node track labelled
  with the five published stages: `Search` / `Parse` / `Dedupe` / `Match` / `Log`. Every dot
  carries its stage, so none is a bare numeral. The track is a `role="img"` labelled with the
  stage list, so assistive tech reads the flow once. The card is roughly twice the height of the
  cards beneath it, so the eye lands there first.
- The three cards are `02 // Volume`, `03 // Scope` and `04 // Academic`, divided by 1px
  `--border` rules. Each has its index in the cell accent, the category in
  `--muted-foreground`, a right-aligned annotation and a 14px line icon, then a 20 × 2px accent
  rule beside the figure. Figures: Source Serif 4 `clamp(1.5rem, 3.6vw, 2rem)`, weight 600,
  tabular numbers; the pipeline figure is `clamp(2rem, 4.5vw, 2.75rem)`. Labels are Inter
  12–13px in `--muted-foreground`.
- Annotations only restate the fact: `Search → Log`, `Daily`, `4 lines`, `2023–2025`.
- One micro-diagram per fact, all `aria-hidden`, all illustration rather than charts:
  - Pipeline: five evenly spaced nodes on a hairline, named endpoints, hollow middles.
  - Volume: a 6px accent band between two bound ticks, with three hairline interior ticks.
  - Scope: four equal segments in rising accent tints, with `Postpaid / Prepaid / DTH / Wi-Fi`
    printed beneath them at every width in 8px mono.
  - Academic: a 76.4% fill on a ticked baseline and a 3px end marker. The figure prints `7.64`,
    not `7.64 / 10`; `PROFILE.md` gives no denominator, so the fill is a decorative proportion
    of the published figure.
- Accents are the four existing record channels: blue, brass, teal and graphite. They colour
  the index, the short rule, the icon and the diagram; the 8px index mixes 30% ink into its
  accent so the brass channel clears 4.5:1, while rules and diagrams stay raw (graphics need
  3:1). The figure only takes its accent on hover, so colour is never the only carrier of
  meaning.
- Detail layer: a 7% paper grain, a very soft `--link` top light, the tick rail, registration
  crosses and the ink block's hairline rows. There is no heavy shadow, pill button or fake
  dashboard chrome.
- Motion lives in `src/components/home/glance-motion.tsx`, a client island that wraps the
  server-rendered plate. It arms only when the plate starts fully below the fold and only after
  mount; above-fold, no-JS and failed-hydration states keep the finished plate. On entry the
  plate rises 8px and fades, the four cells stagger by 60ms, the accent rules and diagram bars
  draw, the pipeline nodes fire and a single 1.2s sheen crosses the plate once. There is no
  loop, so WCAG 2.2.2 has nothing to pause. `prefers-reduced-motion: reduce` skips arming and
  disarms a run in flight; the sheen is removed in CSS. All Motion controls, timers and
  observers are cleaned up on unmount.
- Accessibility: the section is labelled by its `h2`; the identity rows are a `dl` and the facts
  an `ul`; every figure, label and annotation is real text; icons, diagrams, rail and crosses
  are `aria-hidden`; there is no interactive element, so there is no focus order to manage. The
  ink block's fixed light text clears 4.5:1 on `--navy-900` and `--navy-800`; both themes use
  the existing token contrast, and the plate has no horizontal overflow at 320px.
- No arrows, trend lines, invented chart or invented fact. A real chart drawn from real data is
  allowed from 3.3.

### 25.7 Project cards

One card per published featured project, one anchor to `/projects/<slug>`, `aria-labelledby` the
project title. A card never links to a 404.

Both cards share the meta band, title, summary, figure plate, footer row and hover. FileFlow adds
a two-phase system diagram and a spec sheet; n8n adds a data-path band and a five-stage pipeline.

- Meta band: two-digit index in `--link` on the left; the tools from the row and `personal
  project` stacked right-aligned in mono 11px uppercase `--muted-foreground`, with a 1px
  `--border` rule underneath. Both lines are always reserved, so the two cards share the same
  title start and the same footer rule when they sit side by side.
- Title, serif 30px, moves to `--link` on hover.
- Summary from the published row.
- Figure plate: a 1px `--border` top rule, then a caption row with `Fig. 01`/`Fig. 02` in
  `--link`, the system label, and the stage count on the right, all mono 11px uppercase.
- FileFlow flow: two phase groups under the caption. From 1024px the groups sit side by side
  with a 1px divider and a decorative `ChevronRight` handoff between them; below 1024px they
  stack and the handoff is hidden.
  - Each group header is a 24px bordered square with the two-digit phase index in `--link`, the
    derived phase label (`Organize pass`, `Verify pass`) in mono 11px, and a 1px rule that fills
    the remaining width.
  - Each group holds two stages from the ordered list: a 48px bordered `--diagram` circle with a
    20px `--link` lucide icon, joined by a 1px `--diagram` rail with one muted `ChevronRight`.
    The stage number is 11px mono `--link`; the name is 13px; the derived note is 11px muted and
    capped at 18ch.
  - The rail, chevrons and icons are `aria-hidden`. Each ordered list is labelled by its visible
    phase header, so the diagram still reads as a four-stage list.
  - Stage names are verbatim from lines 60–61. The notes are derived one-liners that restate the
    summary; they add no claim. Approved 2026-12-02.
- FileFlow spec sheet: the `Specification` label, then four ruled rows. Each row is a 16px
  `--link` lucide icon, the 11px mono label, a 1px leader rule and the value right-aligned in
  13px. The rows restate the mechanics: Sort / Type + date, Duplicates / SHA-256, Metadata /
  EXIF, Output / Log + report. No new claim. The block grows to absorb the card's spare height
  so the footer stays pinned.
- n8n data path: a `Data path` label with `03 nodes` above one `<ol aria-label="Data path">` of
  three items in flow order. Each item is a 36px `--diagram` circle with a 16px `--link` lucide
  icon, a 12px value in `--foreground` and the derived role (`Source`, `Model`, `Output`) in
  mono 11px uppercase underneath. A 1px `--diagram` rail joins the node centres; one muted
  `ChevronRight` sits between each pair and is `aria-hidden`. The values are `LinkedIn`,
  `Ollama` and `Google Sheets`; the icons are `Briefcase`, `Cpu` and `FileSpreadsheet`. It
  restates the published source, local model and destination; no new claim. Approved 2026-12-03.
- n8n pipeline: a `The pipeline` label that names the list, then a vertical ordered list under a
  1px rule. Each stage is a 32px `--diagram` circle carrying a 16px `--link` lucide icon and a
  1px `--diagram` connector to the next node (none after the last). The two-digit 11px mono
  `--link` number and the 13px stage name sit on the node's centre line. Stage names are verbatim
  from lines 60-61; no per-stage notes.
- Footer row pinned to the card bottom: the `detail` line (`Error handling · automated log and
  report`, `Prompt engineering · code-level filtering`) and `Read case study` with an arrow.
- No invented metrics, results or client language. Real metrics, results, charts and screenshots
  are allowed.

### 25.8 GitHub row

A slim 12-column card: label `More on GitHub`, the line `Additional Python practice projects`
(line 66), and the handle from line 14 with `ArrowUpRight`, `rel="noopener noreferrer"`, an
`sr-only` new-tab note and a 44px target.

### 25.9 Toolkit section ("The analyst stack")

Rebuilt 2026-12-07 as a lab instrument panel: four core tool cards over a workflow card and a
full-inventory card, closing on one quiet link. Still a 12-column ledger grid, no shadows and no
pill fills; every word comes from lines 27–33.

- Section opener stays `02 / Toolkit` with the heading `The analyst stack` and the intro line.
- Core tools, four cards (span 3 each): SQL, Excel (`advanced`), Python (`scripting, automation,
  file handling`), PostgreSQL. Two columns below 1024px, four across above, in the published
  order. Each card opens on a ruled row: the one-word role at left (`Query`, `Spreadsheets`,
  `Programming`, `Database`) and the two-digit index at right, both mono 11px, matching
  `CardLabel` on the larger cards. Then a 120x72 line drawing of the tool's job, the name in the
  serif and the published detail in mono. A 2px accent rule runs across the card top and a 1px
  rule at 30% across the bottom, in `--record-1` (SQL), `--record-3` (Excel), `--record-2`
  (Python) and `--record-4` (PostgreSQL). The accent is decorative only: it never colours small
  text, so contrast is unaffected. A faint accent wash fades in on hover.
- Drawings: `tool-visual.tsx` holds four inline SVGs — a result table with a highlighted row (SQL),
  a filled grid with a marked cell (Excel), a terminal with a caret (Python), and a cylinder with
  a connection dot (PostgreSQL). All are `aria-hidden` and stroke in `currentColor`; the tool name
  and detail carry the meaning.
- Glyph motion is hover-only. Under `(hover: hover) and (pointer: fine) and
  (prefers-reduced-motion: no-preference)` the card lifts the drawing 2px and pulses the
  highlighted row, cell or dot, plus a 1.2s steps blink on the Python caret. Because nothing
  loops while the pointer is away, no pause control is required; coarse pointers and reduced
  motion get the complete still drawing.
- Workflow card (span 5): an `04 steps` label and one `<ol aria-label="Data workflow">` rail of
  Query, Clean, Automate and Explain. Each step is a 40px circle icon on a 1px `--border` rail,
  a 14px title, a mono two-digit index and the serving tools in mono. The pairing is a design
  grouping of the published inventory, not a new claim: Query — SQL, PostgreSQL; Clean — Excel,
  Google Sheets, Python; Automate — Python, n8n; Explain — Excel, MS PowerPoint, Canva.
- Full inventory card (span 7): an `05 groups` label, then Data and spreadsheets, Analytics and
  automation and Languages (Databases/querying and Programming are represented by the core
  cards and are filtered out). Each group is a ruled heading with a 28px icon tile, a mono count
  and an icon-led divided list; qualifiers stay verbatim (`Excel advanced`, `English professional
  working`, `Tamil native`). A hairline separates a two-column footer of Tools (MS Word, MS
  PowerPoint, Canva) and Working style (the soft skills from line 32), each as a bordered mono
  chip with its own lucide icon. Chips stay non-interactive.
- Section footer: a top hairline rule and the quiet link `Full skills inventory` with `ArrowRight`
  to `/about#about-skills-heading`, on a 44px target.
- Headings run h2 (section) → h3 (core cards, Workflow, Full inventory) → h4 (inventory groups),
  with every group labelled through `aria-labelledby`.

### 25.10 Record section

- Experience card, span 7: two roles (lines 36–50), newest first. Dates in mono uppercase
  tabular numbers with en dashes, title, organization, the first two bullets, and a quiet link
  to `/experience`.
- Education card, span 5: two degrees and the certification (lines 69–75), with the MBA CGPA
  and the `Marketing (secondary)` note, and a quiet link to `/about#about-education-heading`.
- The full text stays on `/experience` and `/about`.

### 25.11 Contact card

The current build's only filled surface: `bg-primary text-primary-foreground`, transparent border,
and `[--ring:var(--primary-foreground)]` so the focus ring stays visible on the fill. Other fills are
allowed.

- Section opener `04 / Contact` in `primary-foreground/70`; heading 30/36px; the relocation line
  built from line 11.
- Actions: `Contact me` (primary-foreground button, `text-primary`), the resume tertiary link
  when set, and GitHub and LinkedIn as primary-foreground links with `ArrowUpRight`.
- Two columns from 1024px; stacked with a full-width button below.
- Never an email address, a phone number or a `mailto:` link.

### 25.12 Motion

- Animation is allowed (3.2 and 3.3): reveals, text effects, count-ups, looping ambient motion,
  parallax, tilt and section-scoped pinning. No scroll hijacking.
- Blocks already inside the viewport at mount are not armed; reduced motion and no-JS render the
  final state.
- Hover: border and title colour in 200ms, arrow nudges 2px in 150ms in the current build. Lift,
  scale, tilt and shadow are allowed.
- Up to six animations may run at once; more is fine if the page still feels fast.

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
| Proof number | 56px | 32px (48px from sm) | serif, tabular |
| Proof fact label | 13px | 13px | sans |
| Proof index, category, rail label | 10–11px | 10–11px | mono uppercase |
| Practical band label | 10px | 10px | mono uppercase |
| Practical band value | 15px | 15px | sans |
| Project spec label, phase label, stage number, path role | 11px | 11px | mono uppercase / tabular |
| Project spec value, stage name | 13px | 13px | sans |
| Project path value | 12px | 12px | sans |
| Card label | 11px | 11px | mono uppercase |
| Diagram note | 11px | 11px | sans |

Arbitrary values in use are recorded in 21.1.

### 25.14 Content rules for the home page

- A chart only when the data is a real series. PROFILE numbers are single values, so the current
  build draws none; a fake dashboard is never allowed (1.3.1 rank 2).
- No hard-coded project count. The cards render from published rows.
- No terminal costume, invented metrics, or effect that pretends to be real analysis.
- No testimonials, logos, client names or invented metrics.
- No more than one primary action per section; the header action is chrome and does not count.
- No blog section while no post is published.
- No email address, phone number or `mailto:` link.

### 25.15 Components and content sources

Components used on the home page, all under `src/components/home/` unless noted: `home-board`,
`hero-copy`, `hero-ledger`, `glance-motion`, `hero-meta`, `lanyard-stage` (with
`lanyard/lanyard`), `status-lamp`, `resume-action`, `section-opener`, `selected-work`,
`project-card`, `fileflow-card`, `project-card-header`, `project-figure`, `more-on-github`,
`toolkit-section`, `core-tool-card`, `tool-visual`, `inventory-panel`, `workflow-panel`,
`record-section`, `record-motion`, and `bento-card`. Shared pieces are `marker-text` and `button`
in `src/components/ui/`, `Reveal` in `src/components/motion/`, and `ClosingCta` in
`src/components/closing-cta.tsx` (the ink contact band shared with About). `identity-card`,
`current-card`, `quality-loop` and `proof-ledger` are the retired Home 2.0 card set and are no
longer imported by `/`. The earlier `pipeline` and `contact-section` component names do not exist
as files: project flows live inside the card figures, and `ClosingCta` renders the contact band.

`src/lib/home.ts` holds the home copy and imports the facts from `site.ts`, `profile.ts` and
`skills.ts`, so the page cannot drift from the inner pages. Project cards read the published
database rows through `getFeaturedProjects()`; `homeProjectConfigs` adds the stage/config copy
(pipeline stages, n8n data path, FileFlow phases and spec labels) and the card framing. The
shared projects intro comes from `src/lib/projects.ts`.

Derived strings, approved 2026-12-02: the eyebrow, the statement, the three current duties, the
quality loop, the project stage notes and the relocation line. Everything else is verbatim from
`PROFILE.md`.

---

End of file.


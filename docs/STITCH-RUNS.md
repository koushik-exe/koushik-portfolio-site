# Stitch run log

One entry per generation. Prompts are copied from the call that was made, never rebuilt from
memory. See `docs/STITCH-WORKFLOW.md` for the procedure.

> **Review-artifact note (2026-12-24):** The review images and HTML exports previously saved
> under `docs/stitch-review/` were removed from the tracked repository. Paths to them below are
> retained as the historical record of the original runs. The QA scripts now live under
> `scripts/qa/` and write screenshots to the OS temp directory (or `QA_OUT_DIR`) by default;
> they do not recreate `docs/stitch-review/`.

---

## 2026-12-07 — Home toolkit section (attached, verified)

| Field    | Value                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Project  | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" (`PROJECT_DESIGN`, origin `MCP`)                                |
| Screen   | `projects/9757286514949987213/screens/a208bcedb4d749c883203d146073792c`                                                                |
| Title    | The Analyst Stack                                                                                                                      |
| Render   | 2560×2048, `DESKTOP`                                                                                                                   |
| Model    | `GEMINI_3_8_FLASH`                                                                                                                     |
| Attached | yes — `update_project`, canvas 1280×1024 at (0, 0), label "The Analyst Stack", `needsLayout: false`, `updateMask: ["screenInstances"]` |
| Verified | `list_screens` → 1 screen; `get_project` → 1 instance; re-checked with `npm run stitch:attach` → already attached, no change written   |
| Used for | the home page "The analyst stack" rebuild                                                                                              |

### Prompt (verbatim)

> Desktop 1280px light-theme section for a data analyst portfolio: mono label "02 / TOOLKIT",
> serif heading "The analyst stack", intro line. A 12-column bento: four white core-tool cards
> (SQL, Excel, Python, PostgreSQL) with line-art glyphs and accent rules; a Workflow card with
> four vertical steps (Query, Clean, Automate, Explain); an inventory card with Data and
> spreadsheets, Analytics and automation, Languages, then Tools and Working style chips. Warm
> paper #f4f0e6, white cards, 1px #e2e0d8 hairlines, 8px radius, no shadows, no pills, editorial
> Swiss ledger style.

Stored as a single paragraph in the call; wrapped here for reading only.

### What was adopted and rejected

- Adopted: the composition — four instrument cards on one row, then a 5+7 second row closing on
  one quiet link.
- Rejected: the mock's Material palette (`#f8f9ff`, `#004ac6`, `#006a61`, `#824500`), its
  Tailwind CDN markup, and its invented tool details ("Window functions", "pandas").
- Rebuilt with this project's tokens (`--record-1..4`), `BentoCard`, `SectionOpener` and copy
  from `PROFILE.md` lines 27–33.

### Notes

- `get_screen` returns `prompt: null` for this screen, so this log is the only record of the
  prompt. A second, later generation on this project returned a screen that was never attached
  or named; it is not counted here.

---

## 2026-12-07 — Home toolkit section, earlier attempts (unrecoverable)

Two generations ran before the working one. Neither screen resource name was captured, so
neither is reusable and neither is reconstructed here.

| Project                        | Prompt                                                                               | Response                                 | State                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------- | ------------------------------------------------------- |
| `projects/9757286514949987213` | longer first draft (layout, tokens, glyphs, workflow, inventory, "no invented data") | 6 components, one `design` with 1 screen | screen name not captured; project stayed at 0 instances |
| `projects/3512823949500104797` | reuse of the "Warm Ledger" design system `assets/2b12a13ae9034a8abf078a31d44fdb51`   | `outputCount: 5`                         | screen name not captured; `list_screens` still 0        |

Lesson recorded in the procedure: read `design.screens[0].name` from the response before doing
anything else. A generation whose result is not named is a generation that has to be paid for
twice.

---

## 2026-12-07 — Home "At a glance", free Stitch strip (attached, verified)

| Field    | Value                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------- |
| Project  | `projects/3512823949500104797`                                                                                              |
| Light    | `projects/3512823949500104797/screens/1e8780bfa12e4fd99d92675b320b929f` — "At a glance — 1280 × 400 Section"              |
| Dark     | `projects/3512823949500104797/screens/168500cf426342778f6777308eb3002a` — "At a glance — Dark Mode (#070a12)"              |
| Render   | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for both                                                                           |
| Attached | yes — light "At a glance - Light" at 1280×400 (0, 0); dark "At a glance - Dark" at 1280×400 (1400, 0)                      |
| Verified | `list_screens` → 5 screens; `get_project` has both instances. The first light attach wrote but failed project verification; a retry passed |
| Used for | the Home 3.12 at-a-glance strip                                                                                             |

### Light prompt (verbatim)

> Create one section design that fills a 1280 × 400 canvas. Background: #f4f0e6.
>
> Content only:
> At a glance
> 5 stages in the n8n automation pipeline
> 30–100+ inbound calls a day at Airtel
> 4 service lines handled: Postpaid, Prepaid, DTH, Wi-Fi
> 7.64 MBA CGPA, Business Analytics
>
> That is all the content. You choose the layout, typography, colors and graphics. Design freely.

### Dark prompt (verbatim)

> Keep this exact design, layout and content. Recreate it in dark mode with a #070a12 background.

### What was adopted and rejected

- Adopted: the whole composition — serif heading over a hairline, four equal cards, one large
  serif figure per card, and the four drawings (five pipeline dots, segmented 30–100+ range bar,
  four service pills, 76.4% CGPA track). The light and dark screens supply the exact palette.
- Adopted: the dark screen's colours (`#0e131f` cards, `#1e293b` rules, `#f8fafc` ink, `#94a3b8`
  labels, `#f59e0b` amber, `#3b82f6` meter).
- Changed: the light mono label is `#6f7178`, not Stitch's `#75777e`, because `#75777e` measures
  4.25:1 on the card and the 11px text gate is 4.5:1. `#6f7178` measures 4.64:1.
- Changed: the scope card label is `service lines handled`; the four pills below it repeat the
  published names, so the full list in the label was redundant.
- Changed: the CGPA caption prints `7.64`, not `7.64 / 10`; `PROFILE.md` gives the CGPA without a
  scale, so the denominator was not adopted.
- Rebuilt in this stack with `--glance-*` tokens and plain HTML; no Stitch HTML or libraries were
  copied.

### Superseded screens from the same task

| Screen                                                            | Title                          | State                                                        |
| ----------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------ |
| `projects/3512823949500104797/screens/f17ce9ad13714c53a5935036a52a0921` | Navy Instrument Panel          | generated, never attached; rejected for height and fixed dark surface |
| `projects/3512823949500104797/screens/d66ed1cfd5344201b7381154eb316c51` | At a glance (Compact Strip)    | generated, never attached; rejected as still too dense       |

Their prompts are not reproduced here: the Navy prompt was not retained, and the compact-strip
prompt was replaced by the free prompt above. The screen names are recorded so a later run can see
what was tried and why it was not built.

---

## 2026-12-07 — Home "At a glance", crafted detail round (attached, verified)

| Field           | Value                                                                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project         | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept"                                                                                   |
| Design system   | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" (Source Serif 4 / Inter / JetBrains Mono)                                          |
| Base screen     | `projects/9757286514949987213/screens/d0806aa973ee4ae7ad55decba0b2428a` — "At a glance — Crafted Editorial Ledger"                                      |
| Variant screen  | `projects/9757286514949987213/screens/04be8231c8a347a7abefd50f82c551b7` — "At a glance — Technical Specimen Sheet"                                       |
| Render          | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for both                                                                                                        |
| Attached        | yes — base at 1280×1024 (0, 0), variant at 1280×1024 (1400, 0), labels as above, `needsLayout: false`, `updateMask: ["screenInstances"]`                 |
| Verified        | `list_screens` → 3 screens; `get_project` → 3 instances, both chosen screens present. Re-runs would be no-ops                                                                 |
| Owner review    | owner chose both files and asked to merge them: `01-base-crafted-editorial-ledger.png` + `02-technical-specimen-sheet.png`                                |
| Used for        | the Home 3.13 at-a-glance plate, merged from both screens                                                                                                |

### Base prompt (verbatim)

> Design a world-class "At a glance" section for the home page of Koushik C, a data analyst. This is a design-review concept. The owner's note on the last round: "I am expecting more visual elements like small small details, like a world-class level." The section must feel crafted, layered and alive, not like a plain row of numbers.
>
> The approved reference is "The Analyst Stack" section in this same portfolio. Match its editorial light language: warm paper, white hairline cards, Source Serif 4 display, Inter body, JetBrains Mono labels, one thin accent rule per fact, calm density. Then push the craft further with a rich detail layer.
>
> The job. A recruiter should understand who Koushik is, what he can do, and one or two facts that prove it in three seconds. They will not read a paragraph. Keep the section very short: one band, about 280–340px tall at 1280. At 375 it must still work.
>
> Exact content. Use only this. Do not invent facts, dates, employers, metrics, testimonials or extra copy.
> - Section label: "At a glance"
> - Optional short heading: "The short version."
> - Identity: "Junior Analyst at ObjectWays" / "MBA, Business Analytics" / "SQL · Excel · Python"
> - Fact 1: 5 — stages in the n8n automation pipeline
> - Fact 2: 30–100+ — inbound calls a day at Airtel Black
> - Fact 3: 4 — service lines: Postpaid, Prepaid, DTH, Wi-Fi
> - Fact 4: 7.64 — MBA CGPA, Business Analytics, 2023–2025
> - Footer: "From the record — actual figures, not targets."
>
> Micro-labels may only restate these facts. Safe examples: "SEARCH → LOG", "POSTPAID / PREPAID / DTH / WI-FI", "2023–2025", "04 FACTS", "01 / AT A GLANCE".
>
> Build a rich detail layer. Choose at least eight of these and compose them with restraint:
> - a faint 12-column or baseline grid visible at the card edges
> - corner registration marks, crop marks and tiny ruler ticks
> - a section index "01 / AT A GLANCE" and a "04 FACTS" counter
> - one small bespoke diagram per fact: a 5-node pipeline (Search → Log), a 30–100+ range gauge with bound ticks, four service-line segments, a 76.4% CGPA arc or tick track
> - micro-icons in each fact's accent colour
> - hairline dividers with small crosshairs at intersections
> - a subtle paper grain/noise texture and a very soft top-light gradient
> - one inset panel or second hairline frame for depth
> - a small "From the record" stamp or seal
> - micro-typography: superscript indices, units, tabular figures, small caps, en dashes
> - hover affordances: a spotlight, an accent underline, a number lift; show the resting state but leave the cues
> - a quiet vertical spine label on the left edge
> - a thin accent bracket framing the section
>
> Composition. Your choice. A strong starting point: one editorial card with a 5/7 split — left side the "who" (eyebrow, serif heading, three ruled identity lines), right side a 2×2 proof grid with one micro-diagram per fact. Another strong option: a one-row ledger with a header strip and four detailed cells. Invent something stronger if you see it. The four facts must read as one proof system, not four standalone cards.
>
> Visual language. Warm paper page #f4f0e6; white card #ffffff; 1px hairline #e2e0d8; ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; data accents blue, brass/ochre, teal and graphite. Source Serif 4 for the heading and figures; Inter for identity and labels; JetBrains Mono for eyebrows, categories and annotations. 8px spacing grid, 16px card radius, subtle depth only — no heavy shadows, no pills, no fake charts. One soft top-light gradient and a fine paper grain are welcome.
>
> Motion intent (the build will handle it; show the still). On scroll the card rises 8px and fades in; the four accent rules draw; the micro-diagrams animate once (pipeline nodes fire, range gauge sweeps, service segments draw, CGPA arc fills); the cells stagger. On hover a cell tints, its figure lifts and moves to its accent, its micro-diagram brightens. A very slow quiet sheen crosses the card. Reduced motion shows the final state immediately.
>
> Non-negotiables. Extremely short, instantly scannable, premium, credible for an entry-level analyst. No fake charts, no invented data, no extra copy, no dark full-page panel, no four equal standalone cards, no generic SaaS dashboard chrome. It must feel like "The Analyst Stack" pushed to a higher level of craft, not like a KPI dashboard.
>
> Full creative freedom. Reinterpret the composition, type scale, texture, diagrams and micro-detail. Surprise me with your strongest, most detailed concept. Every detail must earn its place.

### Variant prompt (verbatim)

> Reimagine this "At a glance" section with total freedom, keeping the approved Analyst Stack language and the owner's demand for world-class small details. Keep every exact fact and the three-second recruiter job. Keep it one very short band. Explore different detail systems: technical specimen sheet, layered editorial plate, data instrument, Swiss broadsheet, annotated ledger, kinetic strip. Add small crafted elements — registration marks, ruler ticks, crosshairs, micro-diagrams, micro-labels, stamps, paper grain, layered frames, hover cues — but never clutter or add invented data. No dark full-page panel, no four equal standalone cards, no fake charts, no extra copy. Surprise me with five genuinely different, highly detailed directions.

### What was adopted and rejected

- **Merged, not copied.** The build keeps the base's 5/7 editorial split, vertical spine, per-fact
  accent rule, icons, crosshair, grain and record stamp, then takes the variant's tick rail,
  `Verified record` tag, `01 // Category` numbering, right-aligned specimen annotations and
  crop marks.
- Adopted: the single plate (not four cards), the identity ledger with `ROLE / DEGREE / STACK`,
  `Verified metrics / 04 facts` header, four 2×2 fact cells, one micro-diagram per fact.
- Rejected: the mock's `#f8f9ff` Material palette, its exact hexes, its `Analyst Portfolio`
  navbar and footer, the `30–100+` bound labels as a second copy of the figure, and the
  `7.64 / 10` scale (PROFILE.md gives no denominator).
- Rebuilt with the project's existing tokens (`--card`, `--border`, `--link`, `--record-1..4`),
  Source Serif 4 / Inter / JetBrains Mono and copy from `PROFILE.md` lines 10, 27–28, 46, 48,
  60–61, 69–70.

### Notes

- The owner's review PNGs live in `C:\Users\Koushik\Desktop\at-a-glance-review-v2\`.
- The dark theme is built from the project's own dark tokens, not from a second Stitch render:
  the merged design is token-native, so a dark mock would only restate the same layout.

---

## 2026-12-08 — Home "At a glance", round 3 visual review (generated, not attached)

Owner note: the current plate is good, but he expects more on the visuals — more crafted visual
elements and layered detail at a world-class level. This run is a **design review**, not an
implementation step. The screens are resources; they were not attached to the canvas and no
`src/` file was changed.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" |
| Base | `projects/9757286514949987213/screens/f205a07cd17e45e894fad4784361ede2` — "At a glance — Instrument Plate R3" |
| Variant 1 | `projects/9757286514949987213/screens/4798c33246294c9b8f5d815484fb66f2` — "At a glance — Evidence Instrument Board" |
| Variant 2 | `projects/9757286514949987213/screens/789a3a7d06da4279b98adeb8160d87bb` — "At a glance — Annotated Field Sheet" |
| Variant 3 | `projects/9757286514949987213/screens/16d678d3e7ca40838d3caa1d81f6e5d4` — "At a glance — Poster Signal Wall" |
| Variant 4 | `projects/9757286514949987213/screens/cfc2456a82dc4623800c51d6494e690b` — "At a glance — Magazine Ledger Spread" |
| Variant 5 | `projects/9757286514949987213/screens/cde3d59735cc48b9aa08b7d88f3f5f89` — "At a glance — Data Passport Document" |
| Render | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for all six |
| Attached | no — review only; `list_screens` still shows the three older screens, so none of the six is on the canvas |
| Verified | `get_screen` returned each resource with title, dimensions and screenshot/html file names |
| Review PNGs | `C:\Users\Koushik\Desktop\at-a-glance-review-v3\` |
| Owner review | rejected all six — every concept still read as a white card on paper; asked for a surface that matches the page background |

### Base prompt (verbatim)

> Design a world-class "At a glance" section for the home page of Koushik C, a data analyst. This is design review round 3. The owner's note on the current build: "The design is good, but I am expecting more on the visuals." He wants more crafted visual elements, more life, more layered detail, at a world-class level, while the section stays one very short band and instantly scannable.
>
> THE APPROVED REFERENCE. The portfolio already has a section called "The Analyst Stack" that the owner loves. It is editorial and light: warm paper, white hairline cards, Source Serif 4 display, Inter reading text, JetBrains Mono labels, one thin accent rule per fact, generous whitespace, calm density. It feels like a well-made analyst's working paper, not a SaaS dashboard. This new section must look like a more visually ambitious sibling of that section, not a different product.
>
> THE CURRENT BASELINE. Today's "At a glance" is one editorial plate with a 5/7 split: left identity ledger, right 2x2 proof grid, a spine, a record stamp, micro-diagrams, crop marks and a tick rail. It reads well but is visually quiet. The new round must push the visual layer much further without adding copy, facts or height for its own sake.
>
> THE JOB. A recruiter should understand who Koushik is, what he can do, and one or two facts that prove it in three seconds. They will not read a paragraph. Keep the section very short: one band, about 300-380px tall at 1280. At 768 and 375 it stacks and stays readable.
>
> EXACT CONTENT. Use only this. Do not invent facts, dates, employers, metrics, testimonials, clients, charts or extra copy.
> - Section label: "At a glance"
> - Heading: "The short version."
> - Identity: "Junior Analyst at ObjectWays" / "MBA, Business Analytics" / "SQL - Excel - Python"
> - Fact 1: 5 - stages in the n8n automation pipeline
> - Fact 2: 30-100+ - inbound calls a day at Airtel Black
> - Fact 3: 4 - service lines: Postpaid, Prepaid, DTH, Wi-Fi
> - Fact 4: 7.64 - MBA CGPA, Business Analytics, 2023-2025
> - Footer: "From the record - actual figures, not targets."
> Micro-labels may only restate these facts. Safe examples: "SEARCH -> LOG", "DAILY", "04 LINES", "2023-2025", "04 FACTS", "01 / AT A GLANCE".
>
> DESIGN BRIEF: MAKE THE VISUAL LAYER THE STAR. Every visual must restate a published fact; nothing decorative may imply a claim that is not in the list above. Choose at least ten of these and compose them with restraint, so the plate feels engineered and alive rather than busy:
> - one dominant bespoke data-instrument composition, not four equal boxes: a five-node pipeline with named endpoints (Search -> Log), a 30-100+ range gauge with bound ticks and a sweeping band or needle, four labelled service-line segments, a 76.4% CGPA arc or ticked track
> - layered frames: an outer plate, an inset hairline frame, a third micro-frame around the strongest fact
> - registration marks, crop marks, corner brackets, ruler ticks, dimension lines, small crosshairs at intersections
> - a faint 12-column or baseline grid visible only at the plate edges
> - a vertical spine label and a section index "01 / AT A GLANCE"
> - a "04 FACTS" counter, superscript indices, units, tabular figures, small caps, en dashes
> - one small "From the record" stamp or seal, a perforation or ticket edge, a fold line or index tabs
> - paper grain, a very soft top-light gradient, one whisper of depth
> - per-fact accent colour used on a thin rule, a glyph and one diagram element, never as the only cue
> - micro-icons, one per fact
> - hover cues visible in the resting state: corner brackets, an accent underline, a lifted figure, a brightened diagram
> - a quiet annotation in the margin that restates a real detail, such as the four service names or the degree span
>
> COMPOSITION. Your choice. Strong starting points:
> A) One wide evidence instrument: left identity column, right a 2x2 proof matrix where each cell carries a different instrument drawing; one cell is visually dominant.
> B) A horizontal instrument board with a header strip, a dominant pipeline drawing across the middle, and three compact fact blocks beneath it.
> C) A layered editorial plate with the identity block as a small inset card and the four facts arranged as an annotated technical sheet.
> Invent something stronger if you see it. The four facts must read as one proof system, not four standalone cards. One focal point.
>
> VISUAL LANGUAGE. Warm paper page #f4f0e6; white plate #ffffff; 1px hairline #e2e0d8; ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8. One accent per fact from signal blue, brass #a16207, teal #0e7490 and graphite #565a63. Source Serif 4 for the heading and figures; Inter for identity and labels; JetBrains Mono for eyebrows, categories, annotations and numbers. 8px spacing grid, 16-18px plate radius, hairline rules, subtle depth only. No pills, no heavy shadows, no neon, no glassmorphism, no fake charts, no dark full-page panel, no generic SaaS dashboard chrome.
>
> MOTION INTENT (the build will handle it; show the resting state). On scroll the plate rises 8px and fades once; the four cells stagger; accent rules and diagram bars draw; the pipeline nodes fire; the range gauge sweeps; the CGPA arc fills; a very slow quiet sheen crosses the plate. On hover a cell tints, its figure lifts and moves to its accent, its diagram brightens. Reduced motion shows the final state immediately.
>
> RESPONSIVE INTENT. Design the 1280 desktop plate first. At 768 the plate stacks with identity above proof. At 375 the same stack, 20px padding, facts stay 2x2 or become four compact horizontal strips, no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.
>
> NON-NEGOTIABLES. Extremely short, instantly scannable, premium and credible for an entry-level analyst. Exact facts only. No invented data, no extra paragraphs, no fake charts, no four equal standalone cards, no dashboard chrome. It must feel like "The Analyst Stack" pushed to a much higher level of visual craft.
>
> FULL CREATIVE FREEDOM. Reinterpret the composition, type scale, texture, instrument drawings and micro-detail. Surprise me with your strongest, most visually rich concept. Every detail must earn its place.

### Variant prompt (verbatim)

> Reimagine this "At a glance" section with total freedom, keeping the exact facts and the three-second recruiter job. The owner's note: the current plate is good but he expects more on the visuals - more crafted visual elements, more life, more layered detail, world-class level. Keep it one very short editorial band for a data analyst portfolio, light warm paper, premium and credible.
>
> Keep every exact fact: "At a glance", "The short version.", "Junior Analyst at ObjectWays", "MBA, Business Analytics", "SQL - Excel - Python", 5 stages in the n8n automation pipeline, 30-100+ inbound calls a day at Airtel Black, 4 service lines Postpaid Prepaid DTH Wi-Fi, 7.64 MBA CGPA Business Analytics 2023-2025, "From the record - actual figures, not targets." Do not invent facts, dates, employers, metrics, testimonials, charts or extra copy.
>
> Explore five genuinely different, highly detailed visual directions. Vary the layout, the composition, the type scale, the instrument drawings, the framing and the detail system. Candidate directions: an evidence instrument board, an analyst's annotated field sheet, a poster-like signal wall, a magazine ledger spread, a data passport or record document. You may invent a stronger direction. Each must keep the editorial Analyst Stack language (Source Serif 4, Inter, JetBrains Mono, white plates, 1px hairlines, warm paper, one accent per fact) while pushing the visual craft much further with layered frames, registration marks, ruler ticks, crosshairs, dimension lines, micro-diagrams, micro-labels, stamps, seals, perforations, fold lines, paper grain and a soft top light. Every detail must restate a real fact and earn its place. No fake charts, no dashboard chrome, no dark full-page panel, no four equal standalone cards, no extra copy. The section must stay short and instantly scannable at 1280, and stack cleanly at 768 and 375.

### Honesty notes for implementation

- Four candidates print `76.4%` on the CGPA gauge; two print `7.64/10`. `PROFILE.md` gives `7.64`
  with no scale, so neither label may be published. Keep the tick track; drop the derived text.
- All six mocks use a Material palette and mock site chrome. Nothing is copied; the build uses
  `--card`, `--border`, `--link`, `--record-1..4` and the real site header/footer.
- `SPECIMEN`, `FIELD SHEET`, `P. 01`, `INDEX` and `RECORD` are design labels, not facts.

### Review

The owner has not chosen a file yet. The six PNGs and a short index live in
`C:\Users\Koushik\Desktop\at-a-glance-review-v3\`.

---

## 2026-12-08 — Home "At a glance", round 4 background-native review (generated, not attached)

Round 3 was rejected: every concept read as a white card on the paper. Round 4 removes the white
card and makes the section part of the page field. This is a **design review**, not an
implementation step. The screens are resources; none was attached and no `src/` file changed.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" |
| Open Ledger | `projects/9757286514949987213/screens/48df0f4a2b9a4deaa04a1b14a517b803` — "At a glance — Open Ledger" |
| Paper Wash | `projects/9757286514949987213/screens/36977bc25c674cbeb811e29897b9632c` — "At a glance — Paper Wash" |
| Atmospheric Field | `projects/9757286514949987213/screens/aa37b07bf36f4122b05ebdb727457e25` — "At a glance — Atmospheric Field" |
| Cut-Paper Record | `projects/9757286514949987213/screens/ea78c88f611c4d17b79d1b628c1ceac7` — "At a glance — Cut-Paper Record" |
| Ink Poster | `projects/9757286514949987213/screens/cdc9e831983b42348ef6463bd55e2edf` — "At a glance — Ink Poster on Paper" |
| Render | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for all five |
| Attached | no — review only; the new screens are not on the canvas |
| Verified | `get_screen` returned each resource with title, dimensions and screenshot/html file names |
| Review PNGs | `C:\Users\Koushik\Desktop\at-a-glance-review-v4\` |
| Owner review | pending |

### Exact prompt construction

Each call was one string made of four parts: an opening, the common body, one direction paragraph
and the common suffix. The parts are reproduced verbatim below; no other text was added or removed.

**Opening A (Open Ledger):**

> Design a world-class "At a glance" section for the home page of Koushik C, a data analyst. This is design review round 4. The owner rejected the last six concepts for one reason: "every background is simple white card design only, it needs to be properly match with background." So this round is about the SURFACE. Do not design a white card.

**Opening B (Paper Wash, Atmospheric Field, Cut-Paper Record, Ink Poster):**

> Design a world-class "At a glance" section for the home page of Koushik C, a data analyst. This is design review round 4. The owner rejected the last six concepts because every one was a white card on the page: "it needs to be properly match with background." This round is about the SURFACE. Do not design a white card.

**Common body (all five):**

> THE PAGE SURFACE. The site background is a warm paper field: base #f4f0e6, pale signal-blue bands #e3eaf5 on both sides, a warm ivory centre #fbf8f1, a neutral daylight #f1f3f8, fine paper grain and a very slow drift. It is an atmospheric field, not a flat white page. The section must feel continuous with it.
>
> HARD SURFACE RULE: no white card, no opaque white panel, no floating rectangle. The page background must remain visible around and through the section. Do not use #ffffff as a panel fill. No hard card edge all the way around.
>
> THE APPROVED TYPE REFERENCE. The portfolio's "The Analyst Stack" section is editorial and light: Source Serif 4 display, Inter reading text, JetBrains Mono labels, hairline rules, one thin accent per fact, generous space. Keep that voice and level of craft, but remove the white-card container.
>
> THE JOB. A recruiter should understand who Koushik is, what he can do, and one or two facts that prove it in three seconds. Keep it one very short band, about 300-400px tall at 1280. At 768 and 375 it stacks and stays readable.
>
> EXACT CONTENT. Use only this. Do not invent facts, dates, employers, metrics, testimonials, clients, charts or extra copy.
> - Section label: "At a glance"
> - Heading: "The short version."
> - Identity: "Junior Analyst at ObjectWays" / "MBA, Business Analytics" / "SQL - Excel - Python"
> - Fact 1: 5 - stages in the n8n automation pipeline
> - Fact 2: 30-100+ - inbound calls a day at Airtel Black
> - Fact 3: 4 - service lines: Postpaid, Prepaid, DTH, Wi-Fi
> - Fact 4: 7.64 - MBA CGPA, Business Analytics, 2023-2025
> - Footer: "From the record - actual figures, not targets."
> Micro-labels may only restate these facts. Safe examples: "SEARCH -> LOG", "DAILY", "04 LINES", "2023-2025", "04 FACTS", "01 / AT A GLANCE".

**Direction paragraphs (verbatim, one per call):**

> **Open Ledger.** DIRECTION: OPEN LEDGER. No container at all. The section is a full-width editorial ledger printed directly on the page field. A large serif statement sits left with three ruled identity rows; the four facts run as one ruled ledger row with ink figures, tiny category labels and bespoke diagrams. Use a vertical spine or margin index, tick marks, crop marks, a faint baseline grid and a small record seal. The only surfaces are hairlines, paper-on-paper washes and the page itself. The band's top and bottom rules may fade at the edges so it dissolves into the background. One dominant diagram (the five-node pipeline) may span more space than the others. The four facts must read as one proof system, not four equal cards.

> **Paper Wash.** DIRECTION: PAPER WASH. The section is a soft tonal band blended from the page's own stops: warm paper at the edges, a pale ivory or pale blue wash through the middle, a very soft top light, and only one or two hairlines to define the band. It should read as a section of the page that has been washed with light, not as a card. The wash must be subtle enough that the Grainient would still show through in the build. Inside the wash: a serif statement, three ruled identity rows, and four facts as one proof system with ink figures, mono categories and bespoke diagrams. Use a 5/7 or 4/8 split, a vertical spine or index, tick marks, a faint baseline grid, crop marks and a small record seal. One dominant diagram (the five-node pipeline) may take more space. The four facts must not look like four equal cards.

> **Atmospheric Field.** DIRECTION: ATMOSPHERIC FIELD. A full-bleed band whose top and bottom edges dissolve into the page field: no border, no card, no rectangle. Use a soft radial or linear light that echoes the Grainient (warm ivory centre, pale blue side bands), with fine grain and a very quiet top light. The content sits directly in the field: a serif statement, three ruled identity rows, and four facts floating in generous space with thin rules and bespoke ink diagrams. One dominant diagram (the five-node pipeline) may span a wide area; the other three facts can be lighter. Add a vertical spine or margin index, tick marks, a faint baseline grid, crop marks and a small record seal, but keep the band airy and uncluttered. The edges must fade, not stop. The four facts must read as one proof system, not four equal cards.

> **Cut-Paper Record.** DIRECTION: CUT-PAPER RECORD. Build the section as two or three layered warm-paper sheets: paper #f4f0e6, warm ivory #fbf8f1, pale blue #e3eaf5, deeper paper #edece6. The layers have cut or deckled edges, slight offsets and a very fine shadow, like a printed record assembled on the page. No white sheet. The top layer carries the serif statement and three ruled identity rows; the lower layers carry the four facts, each stamped onto the paper with ink figures, mono categories and bespoke diagrams. Use a vertical spine or index, tick marks, a faint baseline grid, crop marks, a small record seal and paper grain. One dominant diagram (the five-node pipeline) may span more space. The edges must feel cut from the page, not like a card. The four facts must read as one proof system, not four equal cards.

> **Ink Poster on Paper.** DIRECTION: INK POSTER ON PAPER. No white card. One solid ink field (navy #13213c or signal blue #1d4ed8) is used as a poster device for the focal fact or the identity block, and the rest of the section sits directly on the warm paper field. The ink field may be a wide strip, a tall panel or a bold geometric block, but it must not become a full-page dark panel and must not look like a card. The paper part carries the serif statement and the remaining facts with ink figures, mono categories and bespoke diagrams. Use a vertical spine or margin index, tick marks, a faint baseline grid, crop marks and a small record seal. One dominant diagram (the five-node pipeline) may span more space. The edges of the ink field may be sharp or fade; the paper part must dissolve into the page. The four facts must read as one proof system, not four equal cards.

**Common suffix (all five):**

> VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairlines #e2e0d8 or a softer ink alpha; light text on the ink field #fbf8f1. Source Serif 4 for the heading and figures; Inter for identity and labels; JetBrains Mono for eyebrows, categories and annotations. 8px spacing grid. No white fills. No pills. No heavy shadows. No fake charts. No dark full-page panel. No generic SaaS dashboard chrome.
>
> MOTION INTENT (the build will handle it; show the resting state). The band fades and rises 8px once; cells stagger; rules and diagrams draw; the pipeline nodes fire; the range gauge sweeps; the CGPA track fills; one quiet sheen. Hover tints a fact, lifts its figure and brightens its diagram. Reduced motion shows the final state immediately.
>
> RESPONSIVE INTENT. Design the 1280 desktop band first. At 768 the identity stacks above the proof. At 375 the same stack, 20px gutter, facts stay 2x2 or four compact rows, no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.
>
> NON-NEGOTIABLES. No white card. Exact facts only. Extremely short, instantly scannable, premium and credible for an entry-level analyst. No invented data, no extra paragraphs, no fake charts, no four equal standalone cards, no dashboard chrome. It must feel like a section of the page itself.
>
> FULL CREATIVE FREEDOM. Reinterpret the composition, type scale, wash, diagrams and micro-detail. Surprise me with your strongest background-native concept. Every detail must earn its place.

### Honesty notes for implementation

- `Paper Wash` prints `0.00` and `10.0` on the CGPA scale; `Cut-Paper Record` prints `/ 10`.
  `PROFILE.md` gives `7.64` with no scale, so those bound labels must not be published. Keep the
  tick track only.
- Mock site chrome and the Material palette are not adopted. The build uses the real Grainient,
  `--card`, `--border`, `--link` and `--record-1..4`.
- `VERIFIED`, `PROOF LEDGER`, `REC. 01`, `INDEX 01 / 04` and `4 RECORDED FIGURES` are design
  labels, not facts.

### Review

The owner rejected the flat four-column proof side and chose a merge: the ink poster's left block
and top header with the round-3 instrument plate's four-box cluster.

---

## 2026-12-08 — Home "At a glance", round 5 ink poster × instrument plate merge (generated, not attached)

Owner direction:

> "05 Ink Poster, in the ink poster left side of the design is good not the right side so the four
> boxes design needs to come from the '01-base-instrument-plate-r3' … left side of the ink poster
> and top also … you need to take the 4 box in the '01-base-instrument-plate-r3'"

This round is a **merge**, not a new direction. It is a design review only: no `src/` change, no
screen attached, no winner chosen.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" |
| Merge A | `projects/9757286514949987213/screens/de944d4c0fc942a497fa0d6bcc9ad21f` — "At a glance — Ink Poster × Instrument Plate R3" |
| Merge B | `projects/9757286514949987213/screens/03655f105b6e490f980e81b72dbaa18e` — "At a glance — Ink Poster × Instrument Plate R3 (Crafted)" |
| Render | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for both |
| Attached | no — review only |
| Verified | `get_screen` returned each resource with title, dimensions and screenshot/html file names |
| Review PNGs | `C:\Users\Koushik\Desktop\at-a-glance-review-v5\` |
| Owner review | pending |

### Prompt (verbatim)

Both calls used the same common body, followed by one composition note. The common body:

> Design a world-class "At a glance" section for the home page of Koushik C, a data analyst. This is design review round 5, a deliberate MERGE of two approved directions. Do not invent a new layout: combine them exactly as described.
>
> THE PAGE SURFACE. The site background is a warm paper field: base #f4f0e6, pale signal-blue bands #e3eaf5 at the sides, a warm ivory centre #fbf8f1, a neutral daylight #f1f3f8, fine paper grain and a very slow drift. It is an atmospheric field, not a flat white page. The section sits on this field; it must not look like one big white card pasted on the page.
>
> PART 1 — TAKE THE LEFT SIDE AND THE TOP FROM THE "INK POSTER ON PAPER" CONCEPT (already approved by the owner).
> - Left: one solid navy ink block, #13213c, about 36-38% of the band width, full height of the band. Inside it, top: a mono eyebrow "AT A GLANCE" on the left and "REC. 01" on the right, separated by a thin light hairline. Then a large Source Serif 4 name "Koushik C". Then the identity lines "Junior Analyst at ObjectWays" and "MBA, Business Analytics" in light Inter. At the bottom, above a thin light rule, the line "SQL · Excel · Python" in mono, with one small square glyph at the far right. The ink block is a flat, confident, matte field, not a card, no heavy shadow, no gradient, no glass.
> - Top right: the header "The short version." in large Source Serif 4, with a small mono label "VERIFIED RECORD" beside it, a thin rule beneath, and one small circular seal mark at the far right. This header belongs to the paper side and sits above the proof cluster.
>
> PART 2 — TAKE THE FOUR FACT BOXES FROM THE "INSTRUMENT PLATE R3" CONCEPT (already approved by the owner).
> Replace the flat four-column row of the ink poster with the R3 evidence cluster, on the right of the navy block, below the header:
> - One dominant pipeline card spanning the full width of the proof area: mono eyebrow "01 // PIPELINE" at the left and "SEARCH -> LOG" at the right, then the big figure "5" with "stages in the n8n automation pipeline" beside it, then a five-node horizontal pipeline drawing with named endpoints SEARCH and LOG, numbered nodes 02 03 04 between them, arrows between nodes, and a thin accent rule along the top edge of the card.
> - Directly beneath it, a row of three cards, divided by hairline rules and small crosshair marks at the intersections:
>   - Card "02 // DAILY": figure "30-100+", label "inbound calls a day at Airtel Black", and a horizontal range gauge with bound ticks at 30 and 100+, a brass filled band and a needle.
>   - Card "03 // 04 LINES": figure "4", label "service lines: Postpaid, Prepaid, DTH, Wi-Fi", and four labelled segments POST / PRE / DTH / WI-FI in teal.
>   - Card "04 // 2023-2025": figure "7.64", label "MBA CGPA, Business Analytics, 2023-2025", and a ticked measuring track with a filled portion and a marker.
> - Each card has a thin coloured accent rule at its top edge, a tiny mono category with a micro-icon, and a faint corner bracket. The cards are light paper/ivory white with 1px hairlines and a very small radius, in the same language as the portfolio's approved "The Analyst Stack" cards. They must read as one evidence system under the pipeline, not four unrelated boxes.
> - Footer across the paper side: "From the record - actual figures, not targets." in mono, with "INDEX 01 / 04" at the far right.
>
> PART 3 — SHARED FRAME AND DETAIL.
> A slim vertical spine along the far left of the page (outside the navy block) with rotated mono text "01 / AT A GLANCE" and "04 FACTS". Faint ruler ticks along the top edge of the proof area, small crop marks at the outer corners, one faint baseline grid visible only at the edges, and a whisper of paper grain. Keep the whole band short: about 340-400px tall at 1280.
>
> EXACT CONTENT. Use only this. Do not invent facts, dates, employers, metrics, testimonials, clients, charts, percentages or extra copy.
> - Section label: "At a glance"
> - Heading: "The short version."
> - Name: "Koushik C"
> - Identity: "Junior Analyst at ObjectWays" / "MBA, Business Analytics" / "SQL - Excel - Python"
> - Fact 1: 5 - stages in the n8n automation pipeline
> - Fact 2: 30-100+ - inbound calls a day at Airtel Black
> - Fact 3: 4 - service lines: Postpaid, Prepaid, DTH, Wi-Fi
> - Fact 4: 7.64 - MBA CGPA, Business Analytics, 2023-2025
> - Footer: "From the record - actual figures, not targets."
> Micro-labels may only restate these facts. Never print "76.4%", "7.64/10", "0.00" or "10.0": the profile gives 7.64 with no scale, so only the tick track is allowed, no percentage and no denominator.
>
> VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairlines #e2e0d8; light text on navy #fbf8f1. Source Serif 4 for the name, heading and figures; Inter for identity and body; JetBrains Mono for eyebrows, categories, annotations and footer. 8px spacing grid. Hairline rules. No pills, no heavy shadows, no neon, no glassmorphism, no fake charts, no dark full-page panel, no generic SaaS dashboard chrome.
>
> RESPONSIVE INTENT. Design the 1280 desktop band first. At 768 the navy identity block stacks above the proof cluster, full width. At 375 the same stack, 20px gutter, the pipeline card stays one card, the three fact cards become three compact rows, no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.
>
> NON-NEGOTIABLES. Exactly this merge: ink poster left + ink poster top header + R3 instrument proof cluster. Extremely short, instantly scannable, premium and credible for an entry-level analyst. Exact facts only. No invented data, no extra paragraphs, no fake charts.

Composition note for Merge A:

> COMPOSITION NOTE. Align the top of the navy block with the top of "The short version." header so the band reads as one continuous record: navy block, then a paper proof area that starts with the header and continues into the pipeline card and the three-card row. The navy block and the paper area share the same top and bottom edge. Let the pipeline card be visibly the dominant element, roughly twice the height of the three cards beneath it. Keep generous but tight spacing: no empty gutters, no wasted height.

Composition note for Merge B:

> COMPOSITION NOTE. Same merge, with a more crafted finish: the navy block is flush and sharp-edged, the header sits on a thin ruled shelf, and the pipeline card plus the three cards are framed by one outer hairline that opens where the navy block meets it. Add small registration crosses at the four intersections of the proof grid, a thin double rule under the footer, and one quiet "FROM THE RECORD" stamp tucked at the bottom-right of the paper side. Keep the band compact and dense with detail, never busy. The pipeline stays the focal point.

### Honesty notes for implementation

- Both renders pass: no `76.4%`, no `7.64/10`, no `0.00`/`10.0`. Keep the tick track only.
- `VERIFIED RECORD`, `REC. 01`, `INDEX 01 / 04`, `FROM THE RECORD` are design labels, not facts.
- Mock site chrome and the Material palette are not adopted.

### Review

The owner chose **Merge B** and asked for one change: keep the design, but replace the left
block's contents with the current section ledger — `01 / At a glance`, `Verified record`,
`The short version.`, the three ruled `Role` / `Degree` / `Stack` rows, and
`From the record — actual figures, not targets.`

### Attach and verify

- Attached screen: `projects/9757286514949987213/screens/03655f105b6e490f980e81b72dbaa18e`
  ("At a glance — Ink Poster × Instrument Plate R3 (Crafted)").
- `npm run stitch:attach` reported "already on the canvas"; `list_screens` lists the screen and
  `get_project` reports a `screenInstances` entry for it at (2962, 7742), 1280×1024. Both agree.
- Nothing from the mock was copied: no HTML, no Material palette, no mock nav or footer.

### Implemented (Home 3.14)

- `src/components/home/hero-ledger.tsx`: navy identity ledger left, pipeline card + three
  instrument cards right. The left copy is the existing ledger, printed on ink.
- `src/app/globals.css`: `.glance-plate` (76% card wash over the Grainient) and `.glance-ink`
  (`--navy-900` light, `--navy-800` dark). No white card.
- `DESIGN.md` 25.6 and the change log updated; row 3.14 added.
- Verified in the browser at 1280 (light + dark), 768, 375 and 320: no horizontal overflow,
  plate 328px at 1280, service names visible at every width, reduced motion renders the final
  state. `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.

---

## 2026-12-08 — Home "Selected work", round 1 design review (generated, not attached)

Owner note: the current two-card section is good on content but visually flat; he expects much
more and asked for Stitch to push the design trends further. This run is a **design review**, not
an implementation step. Five concepts were generated. None was attached to the canvas and no
`src/` file changed.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" (directions 1–2 only) |
| Editorial Index | `projects/9757286514949987213/screens/30fc1267e3d84a2c808ea3b27010197e` |
| Bento Evidence Board | `projects/9757286514949987213/screens/bd717716c6aa420ba866f019f11b2851` |
| System Blueprint | `projects/9757286514949987213/screens/225c5ed4ce76440b87c2b5f41b05c5fd` |
| Poster Duo | `projects/9757286514949987213/screens/c401cac9383c48f09bf588dc127c0073` |
| Kinetic Ledger | `projects/9757286514949987213/screens/ff6d215bf602488fb23f463b0d908736` |
| Render | 2560×2462, 2560×2494, 2560×2416, 2560×2478, 2560×3148; `DESKTOP`, `GEMINI_3_8_FLASH` |
| Attached | no — review only; none of the five is on the canvas |
| Verified | `get_screen` returned each resource with title, dimensions, device, screenshot and HTML file names |
| Review PNGs | `C:\Users\Koushik\Desktop\selected-work-review-r1\` |
| Owner review | pending |

### Prompt construction

Every call was one string made of two parts: the common body below, immediately followed by that
direction's paragraph. No other text was added or removed.

**Common body (verbatim, all five):**

> SECTION. A home-page section for Koushik C, a data analyst. This is design review round 1 for "Selected work". The current build is two white cards with real content. The owner's note: the content is good, but he expects much more from the design, so push the visual layer far beyond a standard two-card row. This is a portfolio piece for recruiters and hiring managers; it should look like the work of a senior product designer in 2026, not a template.
>
> THE PAGE SURFACE. The live site is not a flat white page. Light theme: a warm paper field, base #f4f0e6, pale signal-blue side bands #e3eaf5, a warm ivory centre #fbf8f1, fine paper grain and a very slow drift. Dark theme: #070a12 with blue and teal folds. The section must feel continuous with that field. It may use cards, tints, washes or ink blocks, but it must not look like a generic white-card row pasted onto paper. Do not design a site navbar, a hero, a footer or a full page; design this section only, at 1280px wide.
>
> THE APPROVED TYPE REFERENCE. The portfolio's "The Analyst Stack" section is editorial and light: Source Serif 4 display, Inter reading text, JetBrains Mono labels, hairline rules, one thin accent per item, generous whitespace, calm density. Keep that voice and level of craft, but take the composition and visual ambition much further.
>
> THE JOB. In one scan a recruiter should see two real personal projects, what each one does, the tools used, and where to read the case study. FileFlow is project 01 and may dominate. The n8n platform is project 02. The GitHub row closes the section. The section must stay scannable in under ten seconds and must not become a long article.
>
> EXACT CONTENT. Use only this. Do not invent facts, dates, employers, metrics, results, clients, testimonials, percentages, star counts, users, screenshots, logos or extra copy.
> - Section label: "01 / Selected work"
> - Heading: "Selected projects"
> - Intro: "These are personal projects, not client work. Each page covers what the project does and the tools I used."
> - Project 1 meta: "01" / "Python" / "personal project"
> - Project 1 title: "FileFlow"
> - Project 1 summary: "A Python tool that organizes files by type and date, flags duplicates with SHA-256 hashing and reads EXIF data from images. It runs a two-phase organize-and-verify pass with error handling, then writes its own log and report."
> - Project 1 figure caption: "Fig. 01 / Two-phase workflow / 04 stages"
> - Phase 1: "01 Organize pass" with "01 Scan — Finds files in the folder" and "02 Organize — Sorts by type and date"
> - Phase 2: "02 Verify pass" with "03 Verify — Checks duplicates and EXIF" and "04 Report — Writes a log and report"
> - Specification: "Sort — Type + date", "Duplicates — SHA-256", "Metadata — EXIF", "Output — Log + report"
> - Project 1 footer: "Error handling · automated log and report" and "Read case study"
> - Project 2 meta: "02" / "n8n · Ollama · Google Sheets" / "personal project"
> - Project 2 title: "n8n AI Career Platform v2"
> - Project 2 summary: "End-to-end job search automation: it scrapes LinkedIn listings, extracts resume data and scores each listing's fit with a model running locally. Five stages — search parameters, job parsing, deduplication, AI match scoring, Google Sheets logging."
> - Project 2 figure caption: "Fig. 02 / Five-stage pipeline / 05 stages"
> - Data path: "Data path / 03 nodes" then "LinkedIn — Source", "Ollama — Model", "Google Sheets — Output"
> - Pipeline: "The pipeline" then "01 Search parameter generation", "02 Job parsing", "03 Deduplication", "04 AI match scoring", "05 Google Sheets logging"
> - Project 2 footer: "Prompt engineering · code-level filtering" and "Read case study"
> - Closing row: "More on GitHub" / "Additional Python practice projects" / "github.com/koushik-exe"
>
> HONESTY. Micro-labels may only restate the facts above. Safe design labels: "01 / 02", "PERSONAL WORK", "FIG. 01", "04 STAGES", "05 STAGES", "03 NODES", "SEARCH → LOG", "TWO-PHASE", "SPECIFICATION". Never print invented metrics, percentages, dates, accuracy, time saved or counts. Do not draw fake screenshots: no fake file manager, fake LinkedIn page, fake spreadsheet with invented rows, fake terminal with invented filenames or fake analytics. Diagrams must be abstract line drawings of the real stages and mechanics only. If a UI surface appears, it may contain only the exact copy above.
>
> DESIGN FREEDOM. Any visual language is allowed: oversized display type, editorial grids, asymmetric bento, layered depth, tinted surfaces, ink blocks, chromatic accent fields, paper grain, blueprint lines, poster composition, sticky index rails, micro-diagrams, hover cues, split-flap figures, kinetic strips. The only limits are honesty and readability. Avoid a plain row of equal cards, generic SaaS dashboard chrome, and decorative filler.
>
> VISUAL LANGUAGE. Paper #f4f0e6; white #ffffff; hairline #e2e0d8; ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63. Source Serif 4 for headings and large figures; Inter for body and reading text; JetBrains Mono for eyebrows, categories, annotations and numbers. 8px spacing grid. Hairlines. No pills unless the concept genuinely calls for one. No heavy drop shadows. No neon. No fake charts. No dark full-page panel.
>
> MOTION INTENT. The build will handle motion; show the resting state and leave quiet cues. On scroll the section rises 8px and fades once; rows stagger; rules and diagrams draw; the pipeline nodes fire; the range and tracks fill; one slow quiet sheen. Hover lifts a project, shifts its accent and brightens its diagram. Reduced motion shows the final state immediately.
>
> RESPONSIVE INTENT. Design the 1280 desktop section first. At 768 the two projects stack, full width. At 375 it becomes one column with a 20px gutter, diagrams stay legible, and there is no horizontal overflow at 320. The mock is a flat still; responsiveness is described here, not delegated.
>
> NON-NEGOTIABLES. Exact facts only. Two projects plus the GitHub row. One clear hierarchy, not two identical boxes. Instantly scannable, premium, credible for an entry-level analyst. No invented data, no fake screenshots, no fake charts, no extra paragraphs, no generic SaaS card row. Every visual detail must restate a real fact and earn its place.

**Direction paragraphs (verbatim, one per call):**

> **Editorial Index.** DIRECTION: EDITORIAL INDEX. Design the section as a magazine feature spread printed directly on the page field, with no card containers. Open with a large editorial masthead: a huge section numeral or the words "Selected work" set at display scale, the heading "Selected projects", the intro, and a slim folio line. Use a 7/5 asymmetric split. FileFlow is the feature: an oversized serif title, the meta band, the summary, a wide ruled specification table, and the two-phase flow drawn as a horizontal editorial timeline with large phase numerals and the four stages. n8n is the narrower column: a vertical five-stage ladder, a compact data-path strip, and its summary. Close with a colophon-style GitHub row. Use running heads, folios, marginalia, hairline rules, a drop cap or oversized initial, and tabular figures. The page background must remain visible; structure comes from hairlines and paper-on-paper washes only. Make it feel like a well-made analyst's working paper, but far more visually ambitious than the current two cards.

> **Bento Evidence Board.** DIRECTION: BENTO EVIDENCE BOARD. Design a 2026 bento system, not a row of equal cards. Put the section on a soft tinted wash or a very quiet framed field so it reads as one composed board. Use asymmetric rounded modules with large radii (20-28px), layered depth, hairline edges and fine grain. FileFlow takes a dominant module of about 8 of 12 columns: inside it, split the space between a two-phase diagram (a horizontal loop with four numbered stages) and a ruled specification ledger. The n8n project takes a 4-column module: a vertical five-stage ladder, the compact data path, and its summary. Add one slim full-width strip for the data path or the GitHub row. One module may be an ink/navy block for contrast, one may be a pale signal-blue tint, one may be paper. Use micro-labels, small glyphs, tiny diagrams, corner brackets, a section index and a sticky-looking vertical index rail. The GitHub row becomes a wide slim module with a large arrow. Bento, but editorial and restrained, never generic SaaS. The two projects must read as one evidence system with FileFlow as the dominant story.

> **System Blueprint.** DIRECTION: SYSTEM BLUEPRINT. Design the section as a precision technical blueprint plate on a deep ink field. The ink is a section device that occupies this band only, not a full-page dark panel; the warm paper page should still be visible at the outer edges or above and below. Use a deep navy #13213c field with a very fine white/blue construction grid, crop marks, coordinate ticks and small registration crosses. FileFlow and n8n are drawn as two large system schematics. FileFlow: a two-phase loop with four numbered nodes, a spec table set like a component list, and callout leaders. n8n: a five-stage horizontal pipeline with the three-node data path drawn above it as a source-model-output line. Use thin white hairlines, signal blue #1d4ed8 and brass #a16207 accents, mono annotations, dimension lines and a small legend. The project names sit in large Source Serif 4 light ink; the summaries in Inter on the ink. High contrast, precise, expensive, engineered. The GitHub row is a slim footer rail on the same plate. Keep the whole thing readable at a glance; blueprint detail must not become clutter.

> **Poster Duo.** DIRECTION: POSTER DUO. Design the section as two bold typographic posters side by side, each project as a poster panel, with a shared masthead above and a colophon ticker below. FileFlow poster: a confident signal-blue #1d4ed8 or warm-ochre color field with a giant "FileFlow" set in Source Serif 4, the two-phase diagram as a strong graphic motif, and the specification set as a small editorial table on paper. n8n poster: a deep navy #13213c field with a giant "v2" or "05" motif, the five-stage pipeline as a vertical or horizontal rhythm, and the data path as a source-model-output strip. Use strong color blocking, oversized type, tight leading, crop marks, registration marks, halftone or paper grain, and a shared editorial masthead carrying "01 / Selected work", "Selected projects" and the intro. The GitHub row is a thin colophon/ticker strip across the bottom. The posters must still carry all the exact copy legibly; this is a designed editorial object, not a gallery of empty art. The two panels should feel like a matched pair, not two unrelated posters.

> **Kinetic Ledger.** DIRECTION: KINETIC LEDGER. Design the section as a motion-first horizontal ledger. A slim left index column holds "01 / Selected work", the heading "Selected projects", the intro, and a vertical progress rail with two markers labelled 01 FileFlow and 02 n8n AI Career Platform v2. The right side is a stacked editorial ledger of two wide rows. Each row opens with a huge index numeral, the project title, the meta, the summary, and a horizontal diagram band. FileFlow's row carries the two-phase flow and the specification as a split band, with large phase numerals. n8n's row carries the five-stage pipeline as a horizontal track, with the three-node data path drawn above it. Use split-flap or odometer-style figures, thin rules, tabular numbers, hover-reveal cues (an accent underline, a lifted title, a brightened diagram), and a marquee-like GitHub strip at the bottom. Generous horizontal rhythm, strong left alignment, no boxed cards unless the concept needs a single inset plate. The mock is a still; leave the motion cues visible so the build can animate them. It must still read instantly and never become a long scrolling article.

### Honesty notes for implementation

- No concept prints a percentage, a user count, a download count, a date, a testimonial or a fake
  chart. The HTML of all five was read back; the only non-fact figure is the design label
  `1280 · SWISS LEDGER` on Poster Duo, which must not be published.
- Bento Evidence Board prints `LOCAL CLI` and `VERIFIED` under the FileFlow spec table. `VERIFIED`
  is a design label that could be read as a claim about the project, so it must be dropped or
  replaced with a neutral label if that concept is chosen.
- System Blueprint prints a legend with `Workflow`, `Pipeline`, `Verification`, `Spec`. Those are
  diagram-type labels, not facts; keep them only if they stay obviously structural.
- No mock uses real project screenshots, which is correct: `PROFILE.md` has no screenshots and
  no measured results. The diagrams are abstract stage drawings only.

### Review

The owner has not chosen a file yet. The five PNGs live in
`C:\Users\Koushik\Desktop\selected-work-review-r1\`:

| File | Concept | Screen |
| --- | --- | --- |
| `01-editorial-index.png` | Editorial Index | `…/screens/30fc1267e3d84a2c808ea3b27010197e` |
| `02-bento-evidence-board.png` | Bento Evidence Board | `…/screens/bd717716c6aa420ba866f019f11b2851` |
| `03-system-blueprint.png` | System Blueprint | `…/screens/225c5ed4ce76440b87c2b5f41b05c5fd` |
| `04-poster-duo.png` | Poster Duo | `…/screens/c401cac9383c48f09bf588dc127c0073` |
| `05-kinetic-ledger.png` | Kinetic Ledger | `…/screens/ff6d215bf602488fb23f463b0d908736` |

### Notes

- The first System Blueprint call failed with `Requested entity was not found` while the shared
  design system was passed. The asset was confirmed present with `list_design_systems`; the retry
  omitted the design system, used the identical prompt, and succeeded. Directions 1–2 passed the
  design system; directions 3–5 did not.
- No screen was attached: this is a review round. A chosen screen can be attached later with
  `npm run stitch:attach -- --project 9757286514949987213 --screen <resource>`.
- The review folder is outside the repo, so no generated image enters git.

---

## 2026-12-08 — Home "Selected work", round 3 (trending) — generated, not attached

Owner rejected all five round-2 concepts and asked for "the trending one". This round moved to a
**new** project and built five 2026 art directions, then rendered the owner's own prompt as a
sixth screen. Review only: nothing attached, no `src/` file changed.

| Field | Value |
| --- | --- |
| Project | `projects/5313950296464506741` — "Koushik Portfolio — Selected Work Trending" |
| Design system | none passed; Stitch used the project default |
| Liquid Glass | `projects/5313950296464506741/screens/273a137f48704fdeaa57dd05c926f75d` — 2560×2706 |
| Isometric 3D System | `projects/5313950296464506741/screens/80240060dd6c49ecbfe8f3c5bd466c26` — 2560×2712 |
| Kinetic Editorial | `projects/5313950296464506741/screens/2f9220b4bbf642bb9cac00c47e440267` — 2560×4160 |
| Luminous Neo-Bento | `projects/5313950296464506741/screens/91937362a76a486abbd65bd670d2497c` — 2560×2692 |
| Editorial Collage | `projects/5313950296464506741/screens/429c26e1d0c34612b5aebabc0c4f29b6` — 2560×2440 |
| Owner prompt — Minimalist Tech | `projects/5313950296464506741/screens/d89e5d7724f74f89bdccb12e65538d71` — 2560×2670 |
| Model | `GEMINI_3_8_FLASH`, `DESKTOP` |
| Attached | no — review only |
| Review PNGs | `C:\Users\Koushik\Desktop\selected-work-trending-review-r1\` |
| Owner review | pending |

### Prompt construction

The five art directions used one common body followed by one direction paragraph. The owner's
prompt was sent on its own, verbatim.

The first Liquid Glass and Luminous Neo-Bento attempts used the word "shader" and returned
512×512 texture assets titled "Shader" with no screenshot. They were regenerated with the final
wording below plus the closing OUTPUT paragraph, which forces a full 1280px section. Directions
2, 3 and 5 were generated with the same body but without that closing OUTPUT paragraph.

**Common body (verbatim; final version):**

> SECTION. A home-page "Selected work" section for Koushik C, a data analyst. Design one section only, at 1280px wide. Do not design a site navbar, hero or footer.
>
> ROUND 3 — TRENDING. Rounds 1 and 2 were rejected. Round 1 was too text-led. Round 2 had the icons but still looked like ordinary cards. The owner's answer to "what does more mean" was: "I am expecting the trending one." This round must look like a 2026 Awwwards-level portfolio section: current art direction, current material and depth language, current motion cues. Keep the current build's greatest strength — every stage and mechanic has its own recognisable icon — and wrap it in genuinely trending visual language. Icon-first readability is mandatory. Trendiness is mandatory. Do not produce a flat white card row.
>
> CURRENT BUILD (the floor, not something to delete). Two project cards: FileFlow wide (about 7 of 12 columns), n8n narrow (about 5 of 12). Meta band with two-digit index, tools, "personal project". Figure plate "Fig. 01 / Two-phase workflow / 04 stages". FileFlow: two phase groups, each with a numbered square header and a rule; stages are 48px circle icons on a rail with chevrons; under each node the number, name and one-line note. Specification: four ruled rows with a 16px icon, mono label, leader, value. n8n: a three-node data path (36px circle icons) then a vertical five-step pipeline (32px circle icons) with a connector. Footer detail line plus "Read case study". Icons: scan frame, folder tree, shield check, scroll/log, fingerprint, image frame, sliders, document, target, spreadsheet, briefcase, CPU, arrows. Make this vocabulary richer, larger, more tactile and more immediately readable — never simpler.
>
> THE JOB. In one scan a recruiter sees two real personal projects, what each one does, the tools used, and where to read the case study. FileFlow may dominate. The GitHub row closes the section. Scannable in under ten seconds; never a long article.
>
> EXACT CONTENT. Use only this. Do not invent facts, dates, employers, metrics, results, clients, testimonials, percentages, star counts, users, logos, screenshots or extra copy.
> - Section label: "01 / Selected work"
> - Heading: "Selected projects"
> - Intro: "These are personal projects, not client work. Each page covers what the project does and the tools I used."
> - Project 1 meta: "01" / "Python" / "personal project"
> - Project 1 title: "FileFlow"
> - Project 1 summary: "A Python tool that organizes files by type and date, flags duplicates with SHA-256 hashing and reads EXIF data from images. It runs a two-phase organize-and-verify pass with error handling, then writes its own log and report."
> - Project 1 figure caption: "Fig. 01 / Two-phase workflow / 04 stages"
> - Phase 1: "01 Organize pass" with "01 Scan — Finds files in the folder" and "02 Organize — Sorts by type and date"
> - Phase 2: "02 Verify pass" with "03 Verify — Checks duplicates and EXIF" and "04 Report — Writes a log and report"
> - Specification: "Sort — Type + date", "Duplicates — SHA-256", "Metadata — EXIF", "Output — Log + report"
> - Project 1 footer: "Error handling · automated log and report" and "Read case study"
> - Project 2 meta: "02" / "n8n · Ollama · Google Sheets" / "personal project"
> - Project 2 title: "n8n AI Career Platform v2"
> - Project 2 summary: "End-to-end job search automation: it scrapes LinkedIn listings, extracts resume data and scores each listing's fit with a model running locally. Five stages — search parameters, job parsing, deduplication, AI match scoring, Google Sheets logging."
> - Project 2 figure caption: "Fig. 02 / Five-stage pipeline / 05 stages"
> - Data path: "Data path / 03 nodes" then "LinkedIn — Source", "Ollama — Model", "Google Sheets — Output"
> - Pipeline: "The pipeline" then "01 Search parameter generation", "02 Job parsing", "03 Deduplication", "04 AI match scoring", "05 Google Sheets logging"
> - Project 2 footer: "Prompt engineering · code-level filtering" and "Read case study"
> - Closing row: "More on GitHub" / "Additional Python practice projects" / "github.com/koushik-exe"
>
> MANDATORY ICON INVENTORY. One distinct icon per item, recognisable at 24-32px, each inside its own medallion or plate. No two icons may look alike.
> - Scan: scan frame with four corner brackets and a sweep line.
> - Organize: folder with a branching tree or sorted tabs.
> - Verify: shield with a check and a fingerprint ridge detail.
> - Report: scroll or log sheet with ruled lines and a check.
> - Sort: folder with two directional arrows (different from Organize).
> - Duplicates: two overlapping fingerprints.
> - Metadata: image frame with a corner EXIF tag.
> - Output: document with an arrow leaving it, or a log sheet.
> - LinkedIn: briefcase.
> - Ollama: CPU chip (runs locally; never a cloud).
> - Google Sheets: spreadsheet grid.
> - Search parameter generation: sliders or tuning dials.
> - Job parsing: document with extraction brackets.
> - Deduplication: stacked layers with a fingerprint.
> - AI match scoring: target with a small spark or node.
> - Google Sheets logging: spreadsheet grid with an arrow entering it.
> - Read case study: arrow right.
> - More on GitHub: arrow up-right.
> Never use an icon that implies a capability not in the facts: no cloud, database, chart, rocket, magic wand, padlock or trophy.
>
> HONESTY. Micro-labels may only restate the facts above. Safe: "01 / 02", "PERSONAL WORK", "FIG. 01", "04 STAGES", "05 STAGES", "03 NODES", "TWO-PHASE", "SPECIFICATION". Never print invented metrics, percentages, dates, accuracy, time saved or counts. Do not draw fake screenshots: no fake file manager, fake LinkedIn page, fake spreadsheet with invented rows, fake terminal with invented filenames or fake analytics. Diagrams are abstract drawings of the real stages only. If a UI surface appears it may contain only the exact copy above.
>
> TRENDING MATERIAL AND LIGHT (2026). Use current award-winning language: liquid glass and frosted acrylic with specular rims, soft refraction and layered depth; 3D extruded tiles and clay or glass icon objects with ambient occlusion and soft shadows; shader and aurora gradient fields with fine grain; iridescent, duotone or chromatic accents; kinetic variable type and marquee strips; broken-grid editorial composition; dark luminous panels where the direction calls for one. Material must communicate hierarchy and depth, never decoration. Quality bar: a senior product designer's 2026 portfolio, not a template, not a SaaS dashboard.
>
> PALETTE. Paper #f4f0e6; white #ffffff; hairline #e2e0d8; ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490. You may add luminous or iridescent tints and a dark field as a section device. Source Serif 4 for display; Inter for body; JetBrains Mono for labels and numbers.
>
> MOTION CUES. Show the resting state but leave it visibly motion-ready: scroll rise and fade once, icons draw, rails connect, scan sweep / fingerprint / target lock move once, nodes fire in order, split-flap numbers, one slow sheen. On hover a node lifts, its plate gains an accent ring and its diagram brightens. Reduced motion shows the final state.
>
> RESPONSIVE. 1280 desktop first. 768 stacks full width. 375 single column with a 20px gutter; icons never hidden or below 24px. No horizontal overflow at 320.
>
> NON-NEGOTIABLES. Icon-first. Every stage, spec row, data-path node and pipeline step has its own meaningful icon. Exact facts. Two projects plus the GitHub row. One clear hierarchy, not two identical boxes. Instantly scannable, premium, credible for an entry-level analyst. Trending 2026 art direction. No invented data, no fake screenshots, no fake charts, no extra paragraphs, no text-only cards.
>
> OUTPUT. One complete 1280px desktop section, rendered at 2560px wide. Never output a 512x512 texture, a material swatch, an icon sheet or a square asset. If the direction mentions a material, apply it inside the full section composition.

**Direction paragraphs (verbatim, final versions):**

> **Liquid Glass.** DIRECTION: LIQUID GLASS. Generate the complete 1280px desktop section, not a texture and not a square asset. Design it as a floating liquid-glass instrument panel over a soft luminous gradient field. The warm paper page stays visible at the edges; the section field is a gentle iridescent wash (pale blue, pearl, a hint of brass) with fine grain. FileFlow is a large frosted-glass slab with a specular rim, inner glow and soft refraction; n8n is a narrower glass slab beside it, offset in depth. Icon medallions become glass orbs: 56-64px frosted discs with a thin luminous rim, a crisp line glyph and a soft coloured shadow. The two-phase rail and the five-stage ladder read as etched light traces through the glass. Specification is a frosted key row. The GitHub row is a slim glass bar. Layer two or three translucent planes with parallax offset. Calm, expensive, luminous, legible — Apple Liquid Glass used for hierarchy, not decoration.

> **Isometric 3D System.** DIRECTION: ISOMETRIC 3D SYSTEM. Design the section as two isometric 3D system boards floating on the paper page with soft ambient shadows. FileFlow is a large extruded rounded board; its four stages are 3D clay or glass tiles standing on the board, connected by a raised track with chevrons; the two phases are shallow trays. The specification is a row of small 3D key tiles. n8n is a narrower vertical board with a three-node data path as floating 3D objects (briefcase, CPU, spreadsheet) and a five-step staircase or track of 3D stage tiles. Icons are extruded 3D objects with soft lighting, not flat lines. Use depth of field, occlusion, one warm key light and a cool fill. Premium product-render aesthetic, tactile and instantly readable. Keep all text flat and crisp on the boards.

> **Kinetic Editorial.** DIRECTION: KINETIC EDITORIAL. Design the section as a kinetic editorial spread with brutalist-luxury energy and broken-grid composition. Oversized Source Serif display, tight leading, huge index numerals, duotone grain, a marquee strip, split-flap numerals and horizontal scroll bands. FileFlow occupies a wide band: four large icon medallions sit on a bold horizontal track with phase brackets above and the specification as a four-column key below. n8n is a stacked band: three data-path medallions, then five stage medallions on a vertical ticker with numbers in a tabular column. High-contrast ink on paper with one electric signal-blue and one brass accent; halftone grain; registration marks; kinetic ticker and arrows. Motion-forward, loud but controlled, still scannable in ten seconds.

> **Luminous Neo-Bento.** DIRECTION: LUMINOUS NEO-BENTO. Generate the complete 1280px desktop section, not a texture and not a square asset. Design it as a dark luminous bento board — a section device, not a full page. Deep navy-to-black field (#0a0f1c to #070a12) with slow aurora light glows in blue, teal and brass, plus fine grain. Asymmetric glass bento tiles with hairline luminous edges: FileFlow is a dominant tile with four glowing icon stations on a light trace and the specification as a four-item key row; n8n is a tall tile with three data-path nodes and a five-stage vertical trace; a slim tile holds the GitHub row. Icons are luminous glass orbs with a crisp glyph and a soft halo. Add small status ticks, coordinate marks and a faint grid. AI-native console, premium and calm, not a game HUD. High contrast, accessible text, all copy legible.

> **Editorial Collage.** DIRECTION: EDITORIAL COLLAGE. Design the section as a layered editorial collage — 2026 maximalism, but controlled and premium. Torn paper edges, halftone dots, tape strips, sticker-like icon medallions, oversized numerals, mixed serif / sans / mono, registration marks and warm paper grain. FileFlow is a large collage sheet: four big sticker icon medallions on a printed rail, phase labels as stamped tabs, the specification as a legend key, a halftone accent panel. n8n is an overlapping narrower sheet with a five-stage sticker ladder and three data-path stickers. Depth comes from real paper layers and soft shadows. Bold, tactile, art-directed, still fully legible and honest.

**Owner prompt (verbatim, sent on its own):**

> An ultra-modern, trendy, and sophisticated next-level engineering portfolio website section based on 2c4642cabc91.png, reimagined in a cutting-edge minimalist tech aesthetic. High-end modern UI/UX design with subtle glassmorphic depth, soft micro-shadows, refined typography hierarchy, and glowing accents on a clean, warm off-white #F8FAFC canvas with delicate micro-grid details.
>
> Top header: "01 / SELECTED WORK" in tiny monospace text on the left. High-contrast bold editorial headline "Selected projects" in a refined modern serif, with the clean sans-serif subtitle "These are personal projects, not client work. Each page covers what the project does and the tools I used."
>
> Two side-by-side elevated project card containers with soft rounded corners (16px), subtle border glows, and frosted-glass card styling:
>
> Left Card (01 / FileFlow):
> - Header: "01" on left, "PYTHON • PERSONAL PROJECT" in a sleek blue-tinted micro pill badge on right.
> - Title: Bold, vibrant cobalt blue typography "FileFlow" with a small technical workflow icon.
> - Body: Crisp, highly legible description: "A Python tool that organizes files by type and date, flags duplicates with SHA-256 hashing and reads EXIF data from images. It runs a two-phase organize-and-verify pass with error handling, then writes its own log and report."
> - Workflow visual: "FIG. 01 / TWO-PHASE WORKFLOW — 04 STAGES" rendered as a sleek visual pipeline with connected rounded badge nodes and micro-icons: [01 Scan -> 02 Organize] (Organize Pass) connected to [03 Verify -> 04 Report] (Verify Pass), with clear flow arrows, glowing micro-indicators, and small captions.
> - Specification table: Clean, high-tech spec list with subtle divider lines, minimal icons, and right-aligned text: SORT — Type + date | DUPLICATES — SHA-256 | METADATA — EXIF | OUTPUT — Log + report.
> - Footer: "Error handling • automated log and report" on left, and an interactive pill button on right "Read case study →" with subtle blue accent.
>
> Right Card (02 / n8n AI Career Platform v2):
> - Header: "02" on left, "N8N • OLLAMA • GOOGLE SHEETS • PERSONAL PROJECT" in sleek technical tags.
> - Title: Bold serif-meets-sans "n8n AI Career Platform v2" with subtle visual weight.
> - Body: Clean technical text describing the job search automation pipeline.
> - Data Path: "FIG. 02 / FIVE-STAGE PIPELINE — 05 STAGES". Visual horizontal data path nodes: [LinkedIn SOURCE] → [Ollama MODEL] → [Google Sheets OUTPUT] with modern platform icons and glowing connector lines.
> - Vertical pipeline timeline labeled "THE PIPELINE" featuring 5 sleek numbered milestone nodes: 01 Search parameter generation, 02 Job parsing, 03 Deduplication, 04 AI match scoring, 05 Google Sheets logging.
> - Footer: "Prompt engineering • code-level filtering" on left, "Read case study →" interactive button on right.
>
> Bottom horizontal banner: "MORE ON GITHUB" on top left, bold "Additional Python practice projects" below, and on the right a sleek clickable button with GitHub logo: "[github.com/koushik-exe](https://github.com/koushik-exe) ↗".
>
> Style: Premium Web UI screenshot, dribbble/behance editorial tech aesthetic, soft natural shadows, micro-interactions, cohesive blue and steel gray accents, crisp vector-like typography, 4k quality, UI design showcase.

### Honesty notes

- No screen prints a percentage, a user count, a download count, a date, a testimonial or a fake
  chart. All six rendered HTMLs were read back and checked.
- The owner-prompt screen adds a Stitch-invented site navbar ("Work / Case Studies / About /
  Resume / Contact") and footer ("© 2025 Data & Analytics Portfolio", "GitHub / Email / Resume").
  These are page chrome outside the section and must not be built.
- The owner-prompt screen's `verified` string is a Material icon ligature, not a claim.
- No mock uses real project screenshots, which is correct: `PROFILE.md` has no screenshots and no
  measured results. Diagrams are abstract stage drawings only.

### Review

| File | Concept | Screen |
| --- | --- | --- |
| `01-liquid-glass.png` | Liquid Glass | `…/screens/273a137f48704fdeaa57dd05c926f75d` |
| `02-isometric-3d.png` | Isometric 3D System | `…/screens/80240060dd6c49ecbfe8f3c5bd466c26` |
| `03-kinetic-editorial.png` | Kinetic Editorial | `…/screens/2f9220b4bbf642bb9cac00c47e440267` |
| `04-luminous-neo-bento.png` | Luminous Neo-Bento | `…/screens/91937362a76a486abbd65bd670d2497c` |
| `05-editorial-collage.png` | Editorial Collage | `…/screens/429c26e1d0c34612b5aebabc0c4f29b6` |
| `06-your-prompt-minimalist-tech.png` | Owner prompt — Minimalist Tech | `…/screens/d89e5d7724f74f89bdccb12e65538d71` |

All PNGs are in `C:\Users\Koushik\Desktop\selected-work-trending-review-r1\`. The owner has not
chosen a file yet. No screen was attached; a chosen one can be attached later with
`npm run stitch:attach -- --project 5313950296464506741 --screen <resource>`.

---

## 2026-12-08 — Home "Selected work", icon motion storyboards — generated, not attached

Owner decision: the current design is approved and will be kept. The request is only micro-motion
for the small icons ("scanning logo ... needs to scan animation motion"). Stitch renders stills,
so four motion specification sheets were generated as keyframe and timing references. Nothing was
attached and no `src/` file changed.

| Field | Value |
| --- | --- |
| Project | `projects/17625245887545107915` — "Koushik Portfolio — Icon Motion Spec" |
| Design system | none passed |
| Scan icon hero | `projects/17625245887545107915/screens/0ba98d63c1d94587add474c335b5fb69` — 2560×2048 |
| FileFlow icon set | `projects/17625245887545107915/screens/25e14ed853a0490993f90f353eb3012c` — 2560×2476 |
| n8n icon set | `projects/17625245887545107915/screens/9f170e56c4234aafa0e8ddacaad5201b` — 2560×2956 |
| Section motion map | `projects/17625245887545107915/screens/4dbcd0e59d5049fe838f3c7357d5f7d5` — 2560×2826 |
| Model | `GEMINI_3_8_FLASH`, `DESKTOP` |
| Attached | no — reference only |
| Review PNGs | `C:\Users\Koushik\Desktop\selected-work-motion-review-r1\` |
| Owner review | pending |

### Prompt construction

Every call was one string: the common body below, immediately followed by that sheet's direction
paragraph. No other text was added.

**Common body (verbatim, all four):**

> MOTION SPECIFICATION SHEET for the "Selected work" section of Koushik C's data-analyst portfolio. The section design is APPROVED and must NOT be redesigned. This is not a website page: do not draw a navbar, hero, footer or a new layout. Produce a motion design storyboard that an engineer will use to animate the existing small icons.
>
> Stitch renders still images, so represent motion with keyframes, ghost/trail frames, motion-path arrows, rotation/scale arcs and timing labels in milliseconds. Use a clean spec-sheet style: warm paper #f4f0e6 or white, ink #17191e, signal blue #1d4ed8, brass #a16207, teal #0e7490, hairline rules, JetBrains Mono labels, Inter captions. Every icon is a crisp line icon (1.5-2px stroke), recognisable at 24-32px. Label each step with timing and easing, e.g. "0ms", "120ms", "240ms", "360ms", "cubic-bezier(0.22,1,0.36,1)". Add a small reduced-motion note where relevant: "reduced motion → final frame".
>
> No fake data, no charts, no screenshots, no invented project facts. These are animation specifications only.

**Direction paragraphs (verbatim):**

> **Scan icon — hero motion.** DIRECTION: SCAN ICON — HERO MOTION SHEET. A large close-up study of the scan icon only, because this is the icon the owner cares about most. Show five keyframes left to right, large (about 160px each): 1) resting scan frame with four corner brackets and no sweep line; 2) a thin horizontal sweep line entering from the top; 3) the sweep line crossing the middle with a soft luminous trail and a faint scanline band; 4) the sweep line exiting the bottom and the corner brackets pulsing outward; 5) settled state with a small status dot. Under each frame print its timing (0ms, 120ms, 240ms, 360ms, 480ms) and a one-line motion note. Draw a motion-path arrow showing the sweep direction and a small easing curve graph. Add a loop/once toggle note. Make it the clearest, most beautiful sheet of the set.

> **FileFlow icon set — motion storyboard.** DIRECTION: FILEFLOW ICON SET — MOTION STORYBOARD. A grid of the FileFlow icons, each with three keyframes (rest → active → settled) and a motion arrow. Icons: scan frame (sweep line travels down, brackets pulse), folder tree (tabs split and files slide into two groups), shield check plus fingerprint (shield stroke draws clockwise, check pops, ridges trace), scroll/log (ruled lines fill in sequence, check stamps), folder with two arrows (the arrows slide apart), overlapping fingerprints (two prints slide together, a match ring pulses), image frame with EXIF tag (frame draws, corner tag slides out), document with arrow (document lifts, arrow travels out). Under each icon print its name, a three-step timing (0ms / 160ms / 320ms) and one easing note. Group them under the caption "FIG. 01 / TWO-PHASE WORKFLOW — 04 STAGES". Keep it a spec sheet, not a card layout.

> **n8n icon set — motion storyboard.** DIRECTION: N8N ICON SET — MOTION STORYBOARD. A grid of the n8n icons, each with three keyframes (rest → active → settled) and a motion arrow. Icons: briefcase (latch clicks, lid opens slightly), CPU chip (pins pulse inward, core glows), spreadsheet grid (cells fill in a wave), sliders (knobs slide to positions), document with extraction brackets (brackets close, a line extracts), stacked layers with fingerprint (layers collapse into one), target with spark (ring closes, spark ignites), spreadsheet with arrow entering (arrow enters, one row highlights). Under each icon print its name, a three-step timing (0ms / 160ms / 320ms) and an easing note. Group them under "FIG. 02 / FIVE-STAGE PIPELINE — 05 STAGES" and "DATA PATH / 03 NODES". Spec sheet, not a card layout.

> **Section motion map.** DIRECTION: SECTION MOTION MAP. Reproduce the CURRENT approved two-card section at 1280px — FileFlow wide on the left, n8n narrow on the right, header above, GitHub row below — but as a motion-annotation overlay. Draw the layout faintly in hairline grey, then overlay numbered motion callouts with small arrows and timing badges: 01 scan sweep on the scan icon; 02 rail draws between stage nodes; 03 nodes fire in sequence with a 60ms stagger; 04 shield stroke draws; 05 fingerprint ridges trace; 06 spec rows stagger in; 07 data-path nodes light in order; 08 target ring closes; 09 spreadsheet cells fill; 10 hover lift plus accent ring on a node; 11 one slow sheen across the section. Add a legend and a short timeline strip from 0 to 1200ms. Do NOT redesign the section; it is the approved current layout with motion notes on top.

### Honesty notes

- The section map contains invented filler that is not from `PROFILE.md`: "Automated document
  verification & pipeline", "Workflow & sheet sync", "CASE_01 / CASE_02", "LATENCY_TARGET <
  120ms", "AUDIT_TRAIL — SHA-256 VERIFIED", "THROUGHPUT — 2,400 DOCS/MIN",
  "github.com/koushik-c/fileflow-n8n-specs" and "VIEW_REPOSITORY". None of these would be built.
- The n8n sheet prints "STATUS: VERIFIED" as a sheet label; drop it in the build.
- Grouping labels on the icon sheets (INGEST, CATEGORIZE, DISTRIBUTE, etc.) are animation
  grouping labels, not project stage names. The real stage names stay as they are.
- The sheets are reference only; they do not change the section copy.

### Review

| File | Sheet | Screen |
| --- | --- | --- |
| `01-scan-icon-motion.png` | Scan icon hero | `…/screens/0ba98d63c1d94587add474c335b5fb69` |
| `02-fileflow-icon-motion.png` | FileFlow icon set | `…/screens/25e14ed853a0490993f90f353eb3012c` |
| `03-n8n-icon-motion.png` | n8n icon set | `…/screens/9f170e56c4234aafa0e8ddacaad5201b` |
| `04-section-motion-map.png` | Section motion map | `…/screens/4dbcd0e59d5049fe838f3c7357d5f7d5` |

All PNGs are in `C:\Users\Koushik\Desktop\selected-work-motion-review-r1\`. The owner has not asked
for implementation yet. No screen was attached.

---

## 2026-12-08 — Home "Record", round 1 quiet review (generated, not attached)

| Field    | Value                                                              |
| -------- | ------------------------------------------------------------------ |
| Project  | `projects/18371380308787968714` — "Koushik Portfolio — Home Record" |
| Design   | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` "Editorial Swiss Ledger"  |
| Model    | `GEMINI_3_8_FLASH`, `DESKTOP`                                       |
| Attached | no                                                                  |
| Used for | design review only; superseded by round 2                           |

### Prompts (verbatim)

Each call sent exactly: the preamble below, then a blank line, then one direction paragraph.
The preamble is stored once instead of five times; the directions are stored one per screen.

```
SECTION. A home-page "Record" section for Koushik C, a data analyst applying for entry-level Data Analyst, Business Analyst and MIS Analyst roles. Design this section only at 1280px wide, as a flat desktop still. Do not design a site navbar, hero, footer or full page.

THE JOB. A recruiter skimming for ten seconds must see the current role and employer first, then the previous role, then the academic record and the certification. They should come away thinking "entry-level, credible, careful with detail, has real work experience and an MBA in Business Analytics". The section must not read as two generic white cards; it is one continuous record. It must feel like the continuation of the portfolio's working-paper language.

THE PAGE SURFACE. Light theme: warm paper field #f4f0e6, pale signal-blue side bands #e3eaf5, warm ivory centre #fbf8f1, fine paper grain and a very slow drift. Dark theme: #070a12 with deep blue and teal folds. The section sits on this field. White cards are allowed only if they genuinely earn their place; a floating white rectangle pasted on the paper is the failure mode the owner has rejected before. Prefer an open ledger, a paper-on-paper wash, a single layered plate, an ink device, or a composition that belongs to the field.

THE APPROVED REFERENCE. The portfolio's "At a glance" section: a navy ink identity block merged with a light evidence cluster, Source Serif 4 display, Inter reading text, JetBrains Mono labels, 1px hairlines, four accent channels (signal blue #1d4ed8, brass #a16207, teal #0e7490, graphite #565a63), registration crosses, a record stamp, calm density. The new Record section should be a sibling of that section and of "The Analyst Stack", not a different product. Do not duplicate the at-a-glance four-fact layout; this section carries chronology and duties.

EXACT CONTENT. Use only this. Do not invent employers, dates, duties, metrics, grades, certifications, tools, testimonials or extra copy. Do not add a photo.
- Section label: "03 / Record"
- Heading: "Work and study"
- Intro: "Two roles, two degrees and one certification, newest first."
- Experience heading: "Experience"; index "01"
- Role 1 date: "Aug 2026 – Present"
- Role 1 title: "Junior Analyst"
- Role 1 org: "ObjectWays · Karur (on-site)"
- Role 1 bullet 1: "Annotate and review egocentric image and video data and NLP text data for AI training projects, following detailed project guidelines and annotation standards."
- Role 1 bullet 2: "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks."
- Role 2 date: "Aug 2025 – Jan 2026"
- Role 2 title: "Business Associate"
- Role 2 org: "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"
- Role 2 bullet 1: "Handled 30 to 100+ inbound calls a day, depending on call flow."
- Role 2 bullet 2: "Resolved queries and complaints across four service lines: postpaid, prepaid, DTH, and Wi-Fi/broadband."
- Experience link: "Full experience"
- Education heading: "Education"; index "02"
- Degree 1 date: "2023–2025"
- Degree 1 title: "MBA, Business Analytics"
- Degree 1 institution: "Rathinam Global University, Coimbatore"
- Degree 1 note: "CGPA 7.64 · Marketing (secondary)"
- Degree 2 date: "2020–2023"
- Degree 2 title: "BBA"
- Degree 2 institution: "Valluvar College of Science and Management, Karur"
- Degree 2 note: "69.6%"
- Certification label: "Certification"
- Certification title: "Honor Diploma in Computer Application (HDCA)"
- Certification institution: "Computer Software College · 2021"
- Certification note: "Advanced Excel, SQL and MS Office"
- Education link: "Education details"

HONESTY. Micro-labels may only restate these facts. Safe design labels: "03 / RECORD", "EXPERIENCE", "EDUCATION", "01", "02", "2020–2026", "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "NEWEST FIRST", "CAREER RECORD", "ACADEMIC RECORD". Never invent a company, client, date, grade, percentage, promotion, project, metric, testimonial or skill. The CGPA is 7.64 with no scale: never print "/10" or "76.4%". The BBA score is "69.6%". Overlapping dates must be shown honestly, not smoothed into a single continuous bar. No fake company logos, no invented screenshots, no fake certificates.

VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairline #e2e0d8; light text on ink #fbf8f1. Source Serif 4 for the heading, role titles and figures; Inter for reading text; JetBrains Mono for dates, labels, categories, scores and annotations. 8px spacing grid. Hairline rules. No pills; no heavy drop shadows; no neon; no glassmorphism; no fake charts; no dark full-page panel. Use color with text, not alone.

MOTION INTENT. The build handles motion; show the resting state with quiet cues. On scroll the record plate rises 8px and fades once; the two columns stagger; rules draw; the timeline ticks draw; small diagrams animate once; one slow quiet sheen. On hover a row tints and its date spine brightens. Reduced motion shows the final state immediately.

RESPONSIVE INTENT. Design the 1280 desktop section first. At 768 it stacks into one column: experience first, education second, full width. At 375 the same single column with a 20px gutter; dates sit above titles; role titles stay at least 20px; body at least 15px; the long bullet lines wrap without overflow; links keep 44px targets; no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.

NON-NEGOTIABLES. Exactly these facts. Two roles, two degrees, one certification. Experience is dominant; education is secondary but fully readable. One continuous composition, not two identical boxes. Instantly scannable, premium, credible for an entry-level analyst. No invented data, no fake logos, no fake charts, no extra copy.
```

Directions, in the order generated:

```
DIRECTION: OPEN CAREER LEDGER. No card containers. Design the section as a full-width editorial ledger printed directly on the page field, with a shared masthead and a faint 12-column and baseline grid. A vertical date spine on the left connects the two roles with ticks; experience occupies 7-8 columns; education is a 4-5 column ruled academic ledger with score marks; the certification is a stamped footer. The band's top and bottom rules may fade into the field. Add crop marks and a small "03 / RECORD" index. Strong hierarchy: "Junior Analyst" is the largest type after the heading; "MBA, Business Analytics" is second. Make it feel like a personnel record from a well-made annual report.
```

```
DIRECTION: INK DOSSIER. One solid navy ink block (#13213c) on the left, about 34-38% of the section width and full height: "03 / RECORD", a large "Koushik C", "Junior Analyst at ObjectWays", "Aug 2026 – Present", a small verified-record seal and "TWO ROLES · TWO DEGREES". On the paper right side: the heading "Work and study", the intro, the experience ledger (two roles with dates in a margin rail and the two bullets each), then education as a ruled lower band with MBA and BBA and the certification as a small ink-stamped strip. The ink block is flat and matte, not a card; the paper side belongs to the field. Do not duplicate the at-a-glance hero copy beyond the role and employer.
```

```
DIRECTION: EDITORIAL CV SPREAD. A magazine spread with an oversized "03" folio in the margin, "Work and study" as a large serif masthead, and a 7/5 asymmetric split. Experience is the feature: each role opens with a huge date range and a thick-to-thin rule, the role title large, two bullets at readable measure, a timeline tick between roles. Education is the sidebar: a compact ruled table of degrees with years in a column, CGPA 7.64 and 69.6% treated as small serif figures, the certification as a colophon at the bottom. Running head, folio, marginal notes, paper grain. No cards; structure comes from rules and space.
```

```
DIRECTION: TECHNICAL RECORD SHEET. An annotated specimen sheet: outer hairline frame, inner registration crosses, ruler ticks, dimension lines, small coordinate labels. Experience and education are two labelled specimen panels on the same sheet, divided by a hairline with crosshairs at the intersections. A timeline strip across the top shows 2020-2026 with two role bands (Aug 2025 – Jan 2026, Aug 2026 – Present) and the two degree spans, honestly overlapping. Mono annotations restate dates and counts: "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "2020-2026". One signal-blue accent channel, one brass channel, one teal channel, one graphite channel. Precise, engineered, no dashboard chrome.
```

```
DIRECTION: TEMPORAL RAIL. A horizontal chronology across the section top: 2020 to 2026 with two role bands and two degree spans drawn as ruled tracks; overlapping periods shown truthfully. Below, the record splits into two columns: experience entries as wide rows hanging from the timeline with date ticks, education as a compact ledger. The timeline is a real diagram of the facts, not decoration. Make the current role's band terminate in an open arrow labelled "Present", and the academic spans run beneath the work bands. Strong horizontal rhythm, generous space, serif names, mono years.
```

### Screens and files

| # | Title | Screen | PNG (`C:\Users\Koushik\Desktop\record-section-review-r1\`) |
| --- | --- | --- | --- |
| 01 | Open Career Ledger | `/screens/55e2ec7d8de847a181b7a2ea06871f43` | `01-open-career-ledger.png` |
| 02 | Ink Dossier | `/screens/8c4975aec1c84590a761db6e092b432b` | `02-ink-dossier.png` |
| 03 | Editorial CV Spread | `/screens/07e63417a43e466b8d124e53586e3462` | `03-editorial-cv-spread.png` |
| 04 | Technical Record Sheet | `/screens/e2c26cd98f7b4ad2b8895afb931a36ae` | `04-technical-record-sheet.png` |
| 05 | Temporal Rail | `/screens/bd22d237f0374b47ac9ab2681f8a9a32` | `05-temporal-rail.png` |

### Outcome

The owner rejected the round: "i am expecting the more visuals elemnts and animations but now is
fully opposite to that". Nothing was attached, nothing was implemented, and round 2 replaced it.

### Notes

- The Stitch download endpoint returns a JSON wrapper (`imageMetadata` + a `dataString` data URI),
  not raw PNG bytes. Each file had to be decoded from `dataString` before it was readable.
- `download_file` returns the same wrapper in `image` (base64, no prefix); the REST endpoint with
  `X-Goog-Api-Key` is the simpler path.
- `list_design_systems` rejects an empty argument object; it needs `projectId`.

---

## 2026-12-08 — Home "Record", round 2 visual and motion review (generated, not attached)

| Field    | Value                                                              |
| -------- | ------------------------------------------------------------------ |
| Project  | `projects/18371380308787968714` — "Koushik Portfolio — Home Record" |
| Design   | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` "Editorial Swiss Ledger"  |
| Model    | `GEMINI_3_8_FLASH`, `DESKTOP`                                       |
| Attached | no                                                                  |
| Used for | design review only; waiting on the owner's pick                     |

### Prompts (verbatim)

Each call sent exactly: the preamble below, then a blank line, then one direction paragraph.

```
SECTION. A home-page "Record" section for Koushik C, a data analyst applying for entry-level Data Analyst, Business Analyst and MIS Analyst roles. Design this section only at 1280px wide, as one complete desktop section. Do not design a site navbar, hero, footer or full page.

ROUND 2 — VISUAL FIRST AND MOTION-READY. The owner rejected round 1 with: "I am expecting the more visuals elements and animations but now is fully opposite to that." Round 1 was too quiet, too text-led, and read like a resume pasted on paper. This round must be visibly richer, layered and alive. It must look like a designed career record — an object with real visual instruments, not a table of text. Motion-ready cues are mandatory: the still must look like it is about to move.

THE JOB. A recruiter skimming for ten seconds must see the current role and employer first, then the previous role, then the academic record and the certification. They should come away thinking "entry-level, credible, careful with detail, has real work experience and an MBA in Business Analytics". The section must not read as two generic white cards. It is one continuous record with one clear focal point.

THE PAGE SURFACE. Light theme: warm paper field #f4f0e6, pale signal-blue side bands #e3eaf5, warm ivory centre #fbf8f1, fine paper grain and a very slow drift. Dark theme: #070a12 with deep blue and teal folds. The section sits on this field. A floating plain white rectangle pasted on the paper is the failure mode the owner has rejected before. Use ink blocks, tonal washes, glass, layered paper, gradients, depth and instrument panels — but the section must still belong to the page, not look like a separate product.

THE APPROVED REFERENCE. The portfolio's "At a glance" section is a navy ink identity block merged with a light evidence cluster; "The Analyst Stack" is a row of editorial instrument cards. Both use Source Serif 4 display, Inter reading text, JetBrains Mono labels, 1px hairlines, signal blue #1d4ed8, brass #a16207, teal #0e7490 and graphite #565a63, plus registration marks, a record stamp and calm density. The new Record section must be a more visually ambitious sibling of those sections, not a different product.

EXACT CONTENT. Use only this. Do not invent employers, dates, duties, metrics, grades, certifications, tools, testimonials or extra copy. Do not add a photo.
- Section label: "03 / Record"
- Heading: "Work and study"
- Intro: "Two roles, two degrees and one certification, newest first."
- Experience heading: "Experience"; index "01"
- Role 1 date: "Aug 2026 – Present"
- Role 1 title: "Junior Analyst"
- Role 1 org: "ObjectWays · Karur (on-site)"
- Role 1 bullet 1: "Annotate and review egocentric image and video data and NLP text data for AI training projects, following detailed project guidelines and annotation standards."
- Role 1 bullet 2: "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks."
- Role 2 date: "Aug 2025 – Jan 2026"
- Role 2 title: "Business Associate"
- Role 2 org: "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"
- Role 2 bullet 1: "Handled 30 to 100+ inbound calls a day, depending on call flow."
- Role 2 bullet 2: "Resolved queries and complaints across four service lines: postpaid, prepaid, DTH, and Wi-Fi/broadband."
- Experience link: "Full experience"
- Education heading: "Education"; index "02"
- Degree 1 date: "2023–2025"
- Degree 1 title: "MBA, Business Analytics"
- Degree 1 institution: "Rathinam Global University, Coimbatore"
- Degree 1 note: "CGPA 7.64 · Marketing (secondary)"
- Degree 2 date: "2020–2023"
- Degree 2 title: "BBA"
- Degree 2 institution: "Valluvar College of Science and Management, Karur"
- Degree 2 note: "69.6%"
- Certification label: "Certification"
- Certification title: "Honor Diploma in Computer Application (HDCA)"
- Certification institution: "Computer Software College · 2021"
- Certification note: "Advanced Excel, SQL and MS Office"
- Education link: "Education details"

UNIQUE VISUAL ELEMENTS. The section must carry real visual instruments, not just type. Choose at least ten and compose them with restraint:
- a real career timeline with a year ruler, role bands and academic spans, honestly overlapping
- one distinct icon medallion per role and per degree, inside its own plate or orb
- duty micro-diagrams that restate the duties: an egocentric image frame with bounding boxes; NLP text lines with token marks; a quality-check pass/fail tick row; a headset with a call wave; four service-line segments for postpaid, prepaid, DTH, Wi-Fi
- a 30–100+ calls range gauge with bound ticks and a needle
- an academic score track for CGPA 7.64 with a marker, and a 69.6% filled track for the BBA
- a certification seal or rosette stamped with HDCA
- a vertical or horizontal spine with rotated section text
- layered frames, registration marks, crop marks, ruler ticks, dimension lines, crosshairs
- an ink panel or ink strip as a section device
- oversized display numerals, folio numbers, split-flap dates, a kinetic marquee strip
- micro-labels and counts that restate facts: "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "2020–2026", "04 SERVICE LINES"
- hover cues visible in the resting state: accent ring, lifted card, brightened diagram, underline sweep

MOTION INTENT — STRONG. The build will handle the actual animation, but the still must show clear motion cues. On scroll: the section rises 10px and fades once; the timeline year ticks draw and the year labels count up; role bands sweep in; icon medallions pop with a spring; the calls gauge needle sweeps; the four service segments fill in sequence; the quality ticks stamp; the score tracks draw; the certification seal rotates in and stamps; the two columns stagger by 60ms; one slow sheen crosses the plate. On hover: a role card lifts 4px and tilts 1 degree, its accent ring glows, its diagram brightens and its date split-flaps. Reduced motion shows the final state immediately. Do not hide any content until an animation fires.

HONESTY. Micro-labels may only restate the facts above. Safe design labels: "03 / RECORD", "EXPERIENCE", "EDUCATION", "01", "02", "2020–2026", "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "NEWEST FIRST", "CAREER RECORD", "ACADEMIC RECORD", "04 SERVICE LINES". Never invent a company, client, date, grade, percentage, promotion, project, metric, testimonial, skill or years-of-experience claim. The CGPA is 7.64 with no scale: never print "/10" or "76.4%". The BBA score is "69.6%". Overlapping dates must be shown honestly, not smoothed into one continuous bar. No fake company logos, no invented screenshots, no fake certificates. Diagrams are illustration of the published duties and figures, not measured analysis.

VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairline #e2e0d8; light text on ink #fbf8f1. Source Serif 4 for the heading, role titles and large figures; Inter for reading text; JetBrains Mono for dates, labels, categories, scores and annotations. 8px spacing grid. Hairline rules. No pills unless the concept genuinely calls for them. No heavy muddy shadows. No neon overload. No fake charts. No dark full-page panel. Use color with text, not alone.

RESPONSIVE INTENT. Design the 1280 desktop section first. At 768 it stacks into one column: experience first, education second, full width. At 375 the same single column with a 20px gutter; dates sit above titles; role titles stay at least 20px; body at least 15px; icon medallions stay visible and at least 28px; the long bullet lines wrap without overflow; links keep 44px targets; no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.

NON-NEGOTIABLES. Exactly these facts. Two roles, two degrees, one certification. Experience is dominant; education is secondary but fully readable. One continuous composition, one focal point, not two identical boxes. Rich visual elements and visible motion cues are mandatory. Instantly scannable, premium and credible for an entry-level analyst. No invented data, no fake logos, no fake charts, no extra copy.
```

Directions, in the order generated:

```
DIRECTION: KINETIC CAREER TIMELINE. Make chronology the hero. A bold horizontal timeline runs across the section with a year ruler from 2020 to 2026 and an open "Present" arrow. Two work bands (Aug 2025 – Jan 2026 in brass, Aug 2026 – Present in signal blue) and two academic spans (2020–2023 and 2023–2025 in teal) are laid on separate ruled tracks, overlapping honestly. Oversized year numerals, split-flap date chips, animated tick marks, connector arrows and a moving focal node make the still feel kinetic. Below the timeline, experience entries hang from the timeline as large lifted cards with icon medallions, duty micro-diagrams and the calls gauge; education is a compact instrument ledger with score tracks and the HDCA seal. Add a kinetic marquee strip with "TWO ROLES · TWO DEGREES · ONE CERTIFICATION · NEWEST FIRST". Big editorial serif names, mono years, paper grain, one slow sheen. Dense but scannable.
```

```
DIRECTION: RECORD INSTRUMENT BOARD. Build one dark luminous instrument board as a section device, not a full-page panel: deep navy to near-black with slow blue, teal and brass glows, fine grain and a faint plotting grid. The board is the career record. Top: "03 / Record", the serif heading "Work and study", and a compact 2020–2026 timeline rail with role and study bands. Main area: three asymmetric glass instrument tiles. Current role tile is dominant: a glass icon orb for ego-video annotation, the current role, employer, dates and duties, plus a small quality-check tick row that stamps. Previous role tile: headset medallion, the call wave, a 30–100+ range gauge with bound ticks and four service segments. Education tile: MBA and BBA score tracks, degree medallions, and a stamped HDCA seal. Use specular rims, soft refraction, layered depth, registration crosses and a live-looking status strip. Premium AI-era analyst console, editorial and calm, not a game HUD.
```

```
DIRECTION: LAYERED GLASS DOSSIER. A floating, layered dossier over a soft luminous gradient field that is warm paper at the edges and pearlescent pale blue, brass and teal through the middle, with fine grain. Left: a deep navy ink identity slab with "03 / Record", a large "Koushik C", "Junior Analyst at ObjectWays", "Aug 2026 – Present", a monogram seal and two hairline counts. Right: three overlapping frosted-glass panels with specular rims, soft refraction and layered depth — current role, previous role, education. A 3D timeline thread weaves through the panels with year beads and an open Present arrow. Icon medallions are 56-64px glass orbs with crisp line glyphs and soft coloured shadows. The calls gauge, service segments, quality ticks and score tracks are etched light traces inside the glass. The HDCA seal is a glass rosette. Calm, expensive, luminous; Apple Liquid Glass used for hierarchy, not decoration.
```

```
DIRECTION: EDITORIAL POSTER WALL. 2026 controlled maximalism. Build the section as a layered editorial poster wall with torn paper edges, halftone dots, tape strips, sticker-like icon medallions, oversized numerals, mixed serif, sans and mono, registration marks and warm paper grain. A giant "03" anchors the left margin. The career timeline is a printed strip across the middle with role bands as coloured tape and academic spans as stamped labels. Current role is a large poster panel with a bright signal-blue or ink field, a giant date, an annotation-frame icon and the quality ticks as a stamped row. Previous role is an overlapping brass poster with a headset medallion, call-wave and the 30–100+ gauge. Education is a smaller academic sheet with degree stickers, score tracks and a wax-like HDCA seal. Depth comes from real paper layers and soft shadows. Bold, tactile, art-directed, still fully legible and honest.
```

```
DIRECTION: ISOMETRIC RECORD SYSTEM. Design the section as two or three isometric 3D boards floating on the warm paper page with soft ambient shadows. Experience board: a large extruded rounded board with the two roles as 3D clay or glass tiles standing on a raised timeline track, connected by arrows; the current role tile is taller and glows with a signal-blue edge; the calls gauge, four service segments and quality ticks are small 3D instrument keys. Education board: a narrower board with the MBA and BBA as stacked 3D tiles, score tracks as raised bars, and the HDCA seal as an embossed 3D rosette. Icons are extruded 3D objects with soft lighting, ambient occlusion and one warm key light plus a cool fill. Depth of field, tiny floating year markers, parallax cues. Premium product-render aesthetic, tactile and instantly readable; all text flat and crisp on the boards.
```

### Screens and files

| # | Title | Screen | PNG (`C:\Users\Koushik\Desktop\record-section-review-r2\`) |
| --- | --- | --- | --- |
| 01 | Kinetic Career Timeline | `/screens/4f9efe1a18a341b6915475880b8ed785` | `01-kinetic-career-timeline.png` |
| 02 | Record Instrument Board | `/screens/c356858c0dc04b12acd1b0d90c9a07b5` | `02-record-instrument-board.png` |
| 03 | Layered Glass Dossier | `/screens/e30c5d64c6034e9eac5daefeed161c6f` | `03-layered-glass-dossier.png` |
| 04 | Editorial Poster Wall | `/screens/7abb1292ec8d40b2a41ce7818791e483` | `04-editorial-poster-wall.png` |
| 05 | Isometric Record System | `/screens/e9146f4769c048a9acda3c1070988e1f` | `05-isometric-record-system.png` |

### Honesty notes

- All five keep the supplied facts. The label sets ("TWO ROLES", "TWO DEGREES", "ONE
  CERTIFICATION", "2020–2026", "04 SERVICE LINES", "NEWEST FIRST", "OVERLAPPING SPANS") restate
  the record and are usable.
- 02, 04 and 05 print a "VERIFIED RECORD" / "CAREER RECORD" / "ACADEMIC LEDGER" label. These are
  section labels, not claims of an external verification; if used, drop "verified".
- 04 prints "NER", "ENT", "REL" tokens and a "QA CHECK PASS" row; 02 prints an ego-frame and a
  quality tick row. These are illustrations of the published duties, not measured results, and
  any build must keep them clearly illustrative.
- 04 truncates the second role date ("Aug 2025 – Jan 20…"); the build keeps the full date.
- 05 prints "PROGRESSION" between the two roles; the order is chronological, not a promotion.
  Drop the word or replace it with "PREVIOUS ROLE".
- Stitch still returns flat stills. The motion described in the prompt is intent for the build,
  not something the PNG proves.

### Notes

- Five screens, one per call; each `design.screens[0].name` was captured immediately.
- No screen was attached. No `src/` file was touched. The owner rejected a single-winner choice
  and asked for a mix of several candidates instead.

---

## 2026-12-08 — Home "Record", round 3 Chronograph mix (generated, not attached)

| Field    | Value                                                              |
| -------- | ------------------------------------------------------------------ |
| Project  | `projects/18371380308787968714` — "Koushik Portfolio — Home Record" |
| Design   | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` "Editorial Swiss Ledger"  |
| Screen   | `projects/18371380308787968714/screens/6d29e5f95b4a405881c2c5a6c6107337` |
| Title    | 03 / Record — The Chronograph Mix                                   |
| Render   | 2560×2878, `DESKTOP`                                                |
| Model    | `GEMINI_3_8_FLASH`                                                  |
| Attached | no                                                                  |
| PNG      | `C:\Users\Koushik\Desktop\record-section-review-r3\01-chronograph-mix.png` |

### Briefing decision

The owner asked for a synthesis rather than one winner. The mix, as briefed and as drawn:

| Source round | Taken | Left behind |
| --- | --- | --- |
| Kinetic Career Timeline | the full-width chronology instrument (2020–2026 ruler, HDCA tick, two academic spans, two work bands, open "Present" arrow) | the card grid below it, oversized year numerals everywhere |
| Layered Glass Dossier | the navy identity plate as the current-role surface, frosted orbs, score tracks, glass rosette | the pearlescent gradient field, stacked floating glass panels |
| Record Instrument Board | ego-frame, text-token lines, QA tick row, 30–100+ range gauge, four service segments, rosette | the dark full-section board |
| Editorial Poster Wall | the oversized "03" folio and the serif/sans/mono scale jump | torn paper, tape, halftone, stickers |
| Isometric Record System | soft ambient shadow and hairline specular edge | extruded 3D boards, isometric grid, clay tiles |

### Prompt (verbatim)

```
SECTION. A home-page "Record" section for Koushik C, a data analyst applying for entry-level Data Analyst, Business Analyst and MIS Analyst roles. Design this section only at 1280px wide, as one complete desktop section, one flat still. Do not design a site navbar, hero, footer or full page.

ROUND 3 — THE CHRONOGRAPH MIX. This is one synthesised direction chosen by the owner after reviewing five earlier rounds. Reproduce this exact mix. Do not drift back into any rejected direction: no quiet text-only resume sheet, no dark full-section instrument board, no pearlescent full-field gradient, no torn paper or tape collage, no isometric 3D boards.

THE JOB. A recruiter skimming for ten seconds must see the current role and employer first, then the previous role, then the academic record and the certification. They should come away thinking "entry-level, credible, careful with detail, has real work experience and an MBA in Business Analytics". The section is one continuous record with one clear focal point, not two generic white cards.

THE PAGE SURFACE. Light theme: warm paper field #f4f0e6, pale signal-blue side bands #e3eaf5, warm ivory centre #fbf8f1, fine paper grain, a very slow drift. The section belongs to this field: structure comes from hairlines, tonal washes and one ink plate. No floating plain white rectangle, no second gradient field competing with the page, no full-section dark board.

THE SIBLINGS. "At a glance" is a navy ink identity block merged with a light evidence cluster. "The Analyst Stack" is a row of editorial instrument cards. Both use Source Serif 4 display, Inter reading text, JetBrains Mono labels, 1px hairlines, signal blue #1d4ed8, brass #a16207, teal #0e7490, graphite #565a63, registration crosses and calm density. This section is their sibling and carries chronology and duties, so do not repeat the four-fact at-a-glance layout.

THE MIX — take exactly these five things and nothing else from the earlier rounds:
1. From the kinetic timeline round: the chronology instrument, full width across the upper section. A 2020 to 2026 year ruler with ticks and year labels, a 2021 HDCA tick, two academic spans (2020–2023 BBA in teal, 2023–2025 MBA in teal, lighter weight), and two work bands on their own rows: Aug 2025 – Jan 2026 Altruist in brass, Aug 2026 – Present ObjectWays in signal blue terminating in an open arrow labelled Present. The spans overlap honestly.
2. From the layered glass round: the deep navy ink plate as the current-role surface, plus frosted icon orbs, score tracks and a glass rosette. But not its pearlescent gradient field and not stacked floating glass panels. Glass appears only as a 1px specular rim, an inner highlight and a soft ambient shadow.
3. From the instrument board round: the instruments only, never its dark board. An egocentric video frame with bounding boxes, text-token lines, a quality-check tick row, a 30 to 100+ range gauge, four service-line segments, the HDCA rosette.
4. From the poster round: one oversized "03" folio in the left margin and a strong serif to sans to mono scale jump. No torn paper, no tape strips, no halftone dots, no sticker medallions.
5. From the isometric round: only a soft ambient shadow and a hairline specular edge for depth. No extruded 3D boards, no isometric grid, no clay tiles.

COMPOSITION AT 1280, top to bottom:
- Header band: mono "03 / RECORD" with a hairline rule, a large serif "Work and study", the intro "Two roles, two degrees and one certification, newest first." On the right, one hairline row of small outlined mono tags: "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", and "2020–2026". A giant "03" folio sits in the left margin, quietly cropped by the section edge.
- Chronology band: the full-width timeline instrument on a very pale wash with top and bottom hairlines, labelled "CAREER TIMELINE · 2020–2026" and "OVERLAPPING SPANS". Clear year ruler, ticks that look like they were just drawn, the bands sitting on separate ruled tracks with small mono labels inside or beside each band.
- Experience band: "01 Experience" and "Full experience →". Then the current role as ONE full-width flat matte navy ink plate (#13213c), interior split 7/5. Left: a vertical date spine with a filled node, "Aug 2026 – Present", a large serif "Junior Analyst", "ObjectWays · Karur (on-site)", and the two duty bullets. Right: an instrument strip of three small tiles — egocentric frame with bounding boxes, text-token lines, QA tick row. Then the previous role as a full-width paper row, separated by a brass hairline, same 7/5 split. Left: an open node on the spine, "Aug 2025 – Jan 2026", "Business Associate", "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)", two duty bullets. Right: a 30 to 100+ range gauge drawn as a filled bar between two bound ticks with "30" and "100+" at the ends, and four service segments labelled postpaid, prepaid, DTH, Wi-Fi.
- Education band: "02 Education" and "Education details →". A three-column ruled ledger on paper, no cards: MBA (2023–2025, "MBA, Business Analytics", "Rathinam Global University, Coimbatore", "CGPA 7.64 · Marketing (secondary)", a teal score track with a marker), BBA (2020–2023, "BBA", "Valluvar College of Science and Management, Karur", "69.6%", a filled teal track), and Certification ("Honor Diploma in Computer Application (HDCA)", "Computer Software College · 2021", "Advanced Excel, SQL and MS Office", the glass rosette stamped HDCA).

EXACT CONTENT. Use only this. Do not invent employers, dates, duties, metrics, grades, certifications, tools, testimonials or extra copy. Do not add a photo.
- Section label: "03 / Record"
- Heading: "Work and study"
- Intro: "Two roles, two degrees and one certification, newest first."
- Experience heading: "Experience"; index "01"
- Role 1 date: "Aug 2026 – Present"
- Role 1 title: "Junior Analyst"
- Role 1 org: "ObjectWays · Karur (on-site)"
- Role 1 bullet 1: "Annotate and review egocentric image and video data and NLP text data for AI training projects, following detailed project guidelines and annotation standards."
- Role 1 bullet 2: "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks."
- Role 2 date: "Aug 2025 – Jan 2026"
- Role 2 title: "Business Associate"
- Role 2 org: "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"
- Role 2 bullet 1: "Handled 30 to 100+ inbound calls a day, depending on call flow."
- Role 2 bullet 2: "Resolved queries and complaints across four service lines: postpaid, prepaid, DTH, and Wi-Fi/broadband."
- Experience link: "Full experience"
- Education heading: "Education"; index "02"
- Degree 1 date: "2023–2025"
- Degree 1 title: "MBA, Business Analytics"
- Degree 1 institution: "Rathinam Global University, Coimbatore"
- Degree 1 note: "CGPA 7.64 · Marketing (secondary)"
- Degree 2 date: "2020–2023"
- Degree 2 title: "BBA"
- Degree 2 institution: "Valluvar College of Science and Management, Karur"
- Degree 2 note: "69.6%"
- Certification label: "Certification"
- Certification title: "Honor Diploma in Computer Application (HDCA)"
- Certification institution: "Computer Software College · 2021"
- Certification note: "Advanced Excel, SQL and MS Office"
- Education link: "Education details"

HONESTY. Micro-labels may only restate these facts. Allowed: "03 / RECORD", "EXPERIENCE", "EDUCATION", "01", "02", "2020–2026", "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "NEWEST FIRST", "CAREER TIMELINE", "OVERLAPPING SPANS", "04 SERVICE LINES", "DAILY CALL VOLUME". Never print "VERIFIED RECORD", "PROGRESSION", invented NER or entity jargon, a years-of-experience claim, a company logo, a fake certificate or a fake chart. The CGPA is 7.64 with no scale: never print "/10" or "76.4%". The BBA score is "69.6%". The calls gauge shows a range from 30 to 100+, never a needle parked at one invented value. Overlapping dates stay honest, never smoothed into one continuous bar. Diagrams illustrate the published duties and figures, they are not measured analysis.

VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; hairline #e2e0d8; light text on ink #fbf8f1. Source Serif 4 for the heading, role titles and degree titles; Inter for reading text; JetBrains Mono for dates, labels, years, scores and annotations. 8px spacing grid, hairline rules, generous measure. The ink plate is the only large dark mass. No heavy muddy shadows, no neon, no fake charts. Use colour with text, never colour alone.

MOTION INTENT — VISIBLE IN THE STILL. This will be built with Motion. The still must show the cues: the ruler line and its ticks read as freshly drawn; the bands read as swept in from their start edges; the current role plate reads as risen once; the orbs read as sprung into place; the QA tick row reads as stamped; the score tracks read as drawn to their figures; the rosette reads as rotated in and stamped. On hover a role row lifts a few pixels and its date spine brightens. Reduced motion shows the final state immediately and no content is hidden before script.

RESPONSIVE INTENT. Design the 1280 desktop section first. At 768 it stacks: the timeline keeps its ruler with tighter year spacing, the two roles become full-width stacked bands, the instrument strips move under the duty text, education becomes a two-column ledger with the certification full width. At 375 one column with a 20px gutter: the horizontal ruler hides and each entry carries its own date range bar so no fact is lost; dates sit above titles; role titles stay at least 20px; body at least 15px; orbs stay at least 28px; long bullet lines wrap without overflow; links keep 44px targets; no horizontal overflow at 320.

NON-NEGOTIABLES. Exactly these facts. Two roles, two degrees, one certification. The current role is the largest element after the heading; education is secondary but fully readable. One continuous composition with four distinct surfaces (chronology instrument, ink plate, paper row, ruled ledger), not two identical boxes. Real visual instruments, not decoration. Instantly scannable, premium, credible for an entry-level analyst. No invented data, no fake logos, no fake charts, no extra copy.
```

### What the frame got right

- The four-surface structure: pale chronology instrument, navy plate, brass-hairline paper row, ruled
  three-column ledger. It reads as one record, not two boxes.
- Hierarchy: "Work and study" → "Junior Analyst" on the ink plate → "Business Associate" → degrees.
- The oversized "03" folio is present but quiet, cropped by the left edge.
- The timeline states 2020–2026, the 2021 HDCA, the two degree spans and the two role bands honestly,
  with "Present" as an open arrow rather than a closed bar.
- The range gauge is a bar between 30 and 100+, with no invented needle position.
- Education is a ruled ledger, not three cards.

### Fixes for the build (not regressions in the frame)

- **MBA score track.** A marker on an unlabelled track implies a scale the CGPA does not have. In the
  build the MBA carries the figure as a serif numeral with a hairline; only the BBA keeps a filled
  0–100% track, because that is the only real percentage.
- **Band weight.** The two work bands render as thin bars with their labels floating beside them.
  Build them as real bands with the label inside or on a shared baseline.
- **Instrument labels.** The frame prints "BDX · FRAME" and "SPAN · TAG". Use "EGOCENTRIC FRAME" and
  plain "TEXT DATA" annotations in the build; no invented annotation vocabulary.
- **Tile outlines.** The three instruments sit in outlined boxes, which reads as dashboard chrome. Use
  hairline-separated clusters with no box.
- **Left half of the timeline.** 2025–26 roles leave the 2020–24 half empty on their rows. Add faint
  year gridlines across every track so the emptiness reads as ruled grid, not a gap.
- The frame is light theme only. Dark theme is a build-time token mapping (paper field to #070a12,
  ink plate to a raised #182742) and was not part of this generation.

### State

No screen was attached. No `src/` file was touched. Waiting on the owner's reply to this frame
before implementation.

---

## 2026-12-08 — Home "Record", round 4 compact size (generated, not attached)

| Field    | Value                                                              |
| -------- | ------------------------------------------------------------------ |
| Project  | `projects/18371380308787968714` — "Koushik Portfolio — Home Record" |
| Design   | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` "Editorial Swiss Ledger"  |
| Screen   | `projects/18371380308787968714/screens/a831f652f07c42438d083e40cb48d847` |
| Title    | 03 / Record — Compact Section                                       |
| Render   | 2560×2048 (`DESKTOP`); section content ends at about y=1600, so ~1280×800 at 1× |
| Model    | `GEMINI_3_8_FLASH`                                                  |
| Attached | no                                                                  |
| PNG      | `C:\Users\Koushik\Desktop\record-section-review-r4\01-chronograph-compact.png` |

### Trigger

The owner rejected round 3: "no i am rejecting these one is soo big / i need a proper size". Round 3
was 2560×2878, i.e. about 1440px tall at 1280 wide. This round keeps the mix and rebuilds it inside
a height budget.

### Prompt (verbatim)

```
SECTION. A home-page "Record" section for Koushik C, a data analyst applying for entry-level Data Analyst, Business Analyst and MIS Analyst roles. One complete desktop section at 1280px wide, one flat still. No site navbar, hero, footer or full page.

SIZE BUDGET — THIS IS THE POINT OF THIS ROUND. The previous version was rejected for being far too tall: it filled a whole page. This section must be COMPACT: a landscape composition that occupies roughly 1280 wide by 780–860 tall, one comfortable scroll-stop. Draw it wide, not tall. Nothing may be stacked into a fourth or fifth full-width band. If the content does not fit, reduce type sizes, tighten inner padding and put things side by side; never grow the height. Keep generous outer margins so the section reads as a designed block, and do not stretch elements to fill vertical space.

LAYOUT — EXACTLY THREE ROWS.
Row A, header, about 120px tall: on the left a mono "03 / RECORD" above a serif "Work and study" at about 44px and the one-line intro "Two roles, two degrees and one certification, newest first."; on the right, in one hairline row, the tags "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "2020–2026". A pale oversized "03" folio sits in the far left margin, low contrast, cropped by the edge, adding no height.
Row B, chronology instrument, about 110–120px tall: one full-width pale band between two hairlines. A single 2020 to 2026 year ruler with ticks and year labels, a 2021 HDCA tick, and four ruled tracks sharing that one ruler: BBA 2020–2023 in teal, MBA 2023–2025 in a lighter teal, Altruist Aug 2025 – Jan 2026 in brass, ObjectWays Aug 2026 – Present in signal blue ending in a small open arrow labelled "Present". Put each label on its band, or in one narrow left gutter, never floating above the band. Faint year gridlines run through every track. The two degrees overlap the work bands honestly.
Row C, two columns, about 460–500px tall: a 7 / 5 split, both columns starting on the same baseline and ending near the same baseline.
Left column, experience, 7 of 12: a compact "01 Experience" heading with a "Full experience →" link on the same line. The current role is one navy ink plate (#13213c) about 270px tall, flat matte with a 1px specular top rim, split inside: left 4 units hold a date spine node, "Aug 2026 – Present", a serif "Junior Analyst" about 28px, "ObjectWays · Karur (on-site)"; right 3 units hold the two duty bullets at 15px. Along the plate's bottom edge runs one horizontal instrument strip of three hairline-separated clusters, no boxes: an egocentric video frame with two bounding boxes, text-token lines, a quality-check tick row. Below it, the previous role is a paper row about 150px tall framed by a brass hairline: left 4 units hold an open spine node, "Aug 2025 – Jan 2026", a serif "Business Associate" about 26px, "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"; right 3 units hold the two duty bullets at 15px. Along its bottom edge, one thin strip: a 30 to 100+ range gauge drawn as a filled bar between two bound ticks with "30" and "100+" at the ends, no needle, and four small service segments labelled postpaid, prepaid, DTH, Wi-Fi.
Right column, education, 5 of 12: a compact "02 Education" heading with an "Education details →" link on the same line, then a ruled ledger with three entries separated by hairlines and no cards. MBA 2023–2025 with "MBA, Business Analytics", "Rathinam Global University, Coimbatore" and "CGPA 7.64 · Marketing (secondary)" set as a serif figure with a short hairline, NOT a progress bar. BBA 2020–2023 with "BBA", "Valluvar College of Science and Management, Karur", "69.6%" and a thin filled 0–100% track. Certification with "Honor Diploma in Computer Application (HDCA)", "Computer Software College · 2021", "Advanced Excel, SQL and MS Office", and a small glass rosette stamped HDCA on the right.

THE PAGE SURFACE. Warm paper field #f4f0e6, pale signal-blue side bands #e3eaf5, warm ivory centre #fbf8f1, fine paper grain. The section belongs to the field: hairlines, tonal washes and exactly one ink plate. No floating white rectangle, no second gradient field, no full-section dark board.

THE SIBLINGS. "At a glance" is a navy ink identity block merged with a light evidence cluster. "The Analyst Stack" is a row of instrument cards. Both use Source Serif 4 display, Inter reading text, JetBrains Mono labels, 1px hairlines, signal blue #1d4ed8, brass #a16207, teal #0e7490 and graphite #565a63. This section is their sibling and carries chronology and duties. Do not repeat the four-fact at-a-glance layout.

EXACT CONTENT. Use only this. Do not invent employers, dates, duties, metrics, grades, certifications, tools, testimonials or extra copy. Do not add a photo.
- Section label: "03 / Record"
- Heading: "Work and study"
- Intro: "Two roles, two degrees and one certification, newest first."
- Experience heading: "Experience"; index "01"
- Role 1 date: "Aug 2026 – Present"
- Role 1 title: "Junior Analyst"
- Role 1 org: "ObjectWays · Karur (on-site)"
- Role 1 bullet 1: "Annotate and review egocentric image and video data and NLP text data for AI training projects, following detailed project guidelines and annotation standards."
- Role 1 bullet 2: "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks."
- Role 2 date: "Aug 2025 – Jan 2026"
- Role 2 title: "Business Associate"
- Role 2 org: "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"
- Role 2 bullet 1: "Handled 30 to 100+ inbound calls a day, depending on call flow."
- Role 2 bullet 2: "Resolved queries and complaints across four service lines: postpaid, prepaid, DTH, and Wi-Fi/broadband."
- Experience link: "Full experience"
- Education heading: "Education"; index "02"
- Degree 1 date: "2023–2025"
- Degree 1 title: "MBA, Business Analytics"
- Degree 1 institution: "Rathinam Global University, Coimbatore"
- Degree 1 note: "CGPA 7.64 · Marketing (secondary)"
- Degree 2 date: "2020–2023"
- Degree 2 title: "BBA"
- Degree 2 institution: "Valluvar College of Science and Management, Karur"
- Degree 2 note: "69.6%"
- Certification label: "Certification"
- Certification title: "Honor Diploma in Computer Application (HDCA)"
- Certification institution: "Computer Software College · 2021"
- Certification note: "Advanced Excel, SQL and MS Office"
- Education link: "Education details"

HONESTY. Micro-labels may only restate these facts. Allowed: "03 / RECORD", "EXPERIENCE", "EDUCATION", "01", "02", "2020–2026", "TWO ROLES", "TWO DEGREES", "ONE CERTIFICATION", "NEWEST FIRST", "CAREER TIMELINE", "OVERLAPPING SPANS", "04 SERVICE LINES", "DAILY CALL VOLUME". Never print "VERIFIED RECORD", "PROGRESSION", invented annotation jargon, a years-of-experience claim, a company logo, a fake certificate or a fake chart. The CGPA is 7.64 with no scale: never print "/10", never give it a progress bar or a marker on an unlabelled track. The BBA score is "69.6%" on a real 0–100% track. The calls gauge shows a range from 30 to 100+, never a needle parked at one invented value. Overlapping dates stay honest. Diagrams illustrate the published duties and figures, they are not measured analysis.

TYPOGRAPHY AND DENSITY. Source Serif 4 for the heading, role titles and degree titles; Inter at 15px for reading text; JetBrains Mono at 11px for dates, years, labels, scores. Heading about 44px, current role title about 28px, previous role title about 26px, degree titles about 20px. 8px spacing grid, 24px column gaps, tight but not cramped line height. Dense and calm, like a well-set reference page, never airy to the point of waste.

MOTION CUES IN THE STILL. The ruler and ticks read as freshly drawn; the bands read as swept from their start edges; the ink plate reads as risen once; the QA ticks read as stamped; the BBA track reads as drawn; the rosette reads as rotated in and stamped. Hover lifts a role row a few pixels and brightens its spine. Reduced motion shows the final state immediately.

RESPONSIVE INTENT. Design the compact 1280 version first. At 768 the two columns stack into one, the instrument strips sit under their duty text, and the timeline keeps its ruler with tighter year spacing. At 375 one column with a 20px gutter, the horizontal ruler hides and each entry carries its own date range bar; dates above titles; role titles at least 20px; body at least 15px; links keep 44px targets; no horizontal overflow at 320.

NON-NEGOTIABLES. Compact landscape block of roughly 1280 by 780–860, three rows only. Exactly these facts: two roles, two degrees, one certification. The current role is the largest element after the heading. Education is secondary but fully readable. One continuous composition with four distinct surfaces (pale chronology instrument, navy plate, paper row, ruled ledger). Real visual instruments, not decoration. No invented data, no fake logos, no fake charts, no extra copy.
```

### What worked

- **Size.** Content ends around y=1600 of a 2048 canvas, so the section is about 1280×800 — the budget
  is met, and it is no longer a full page.
- Three-row structure: header, chronology band, then a 7/5 split that puts experience and education
  on one baseline. This is the right compression.
- The MBA is now set as a serif figure with a hairline stub, not a progress bar, so the CGPA no longer
  implies a scale.
- The BBA keeps a real filled track, the calls gauge keeps a bound bar with no needle, the rosette
  and the ink plate hold their roles.

### Defects in the render

- **Chronology label gutter collapsed.** The four labels stack into one four-line block and collide
  ("Altruist Aug 2025 – Jan" runs into "ObjectWays Aug 2026 – Present"). Two-line labels cannot share
  a 4-row gutter at 1280.
- **Instrument strip clipped.** The three clusters are drawn across the ink plate's bottom edge, so
  their labels sit on the plate boundary and the boxes are cut by the paper row below.
- **ObjectWays band missing.** Only the "→ Present" arrow renders at the right edge, so the current
  role has no band and the chronology reads as three entries, not four.
- Minor: the "Altruist" label overlaps its own bar; the MBA hairline stub reads as a broken rule.

### Fixes to carry into the build

- One line per track: a 150px left gutter with the name only ("BBA", "MBA", "Altruist", "ObjectWays"),
  and the date range inside the band in 9–10px mono. Four tracks at 26px pitch, no collisions.
- The instrument strip gets its own padded row inside the plate, above the plate's bottom hairline, so
  nothing crosses the edge.
- ObjectWays band drawn from Aug 2026 to the open "Present" arrow at the frame's right margin.
- The MBA hairline becomes a short rule attached to the figure, not a track fragment.

### State

No screen was attached. No `src/` file was touched.

---

## 2026-12-08 — Home hero lanyard card faces, round 1 design review (generated, not attached)

Owner note: "current lanyard front and backside is worst in the design" — he wants Stitch to design
both card faces at world-class designer level. This run is a **design review**, not an
implementation step. Six screens were generated (three complete cards, front and back). None was
attached to the canvas and no `src/` file was changed.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" |
| A front | `projects/9757286514949987213/screens/14646a4f23b745d880eb6e2df1d00ac3` — "ID Badge Front — Credential 01 (Editorial Ledger)" |
| A back | `projects/9757286514949987213/screens/b09bcd8e96d04fc586a4c4ab5f291e59` — "ID Badge Back — Credential 01 (Ink Reverse)" |
| B front | `projects/9757286514949987213/screens/e7e654e292d44d86bbfca44e2971be66` — "ID Badge Front — Instrument Specimen (Round 1)" |
| B back | `projects/9757286514949987213/screens/4af07bb198004612b2cf88bb213ea7ba` — "ID Badge Back — Instrument Inventory" |
| C front | `projects/9757286514949987213/screens/21f092c86eea45ce867273dc29b4905f` — "ID Badge Front — Ink Poster (Round 1)" |
| C back | `projects/9757286514949987213/screens/1eeddc33c6374380a3210a26f27c10ec` — "ID Badge Back — Poster Reverse" |
| Superseded | `projects/9757286514949987213/screens/3dcdceae61bd406eaf3d0210f3dd38d2` — first B front; its vertical spine label collided with the SQL/Excel/Python block, so it was regenerated |
| Render | 2560×2048, `DESKTOP`, `GEMINI_3_8_FLASH` for all |
| Attached | no — review only; the project canvas still shows the 33 earlier instances |
| Verified | `get_screen` returned each resource with title, dimensions, device, screenshot and HTML file names |
| Review PNGs | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\` |
| Owner review | pending |

### Review PNGs

| # | File | Face |
| --- | --- | --- |
| 01 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\01-front-credential-01.png` | A front |
| 02 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\02-back-credential-01.png` | A back |
| 03 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\03-front-instrument-specimen.png` | B front |
| 04 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\04-back-instrument-inventory.png` | B back |
| 05 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\05-front-ink-poster.png` | C front |
| 06 | `C:\Users\Koushik\Desktop\lanyard-card-review-r1\06-back-poster-reverse.png` | C back |

### Prompt construction

Each call was one string: the face common body, then one direction paragraph. The bodies and
directions are reproduced verbatim below. The A front call wrote "white/ivory plates" in the
approved-reference line; the B and C front calls wrote "ivory plates". That is the only wording
difference between the three front bodies.

**Front common body (verbatim):**

> CARD FACE ARTWORK — DESIGN REVIEW ROUND 1. Design the FRONT face of a physical ID badge for
> Koushik C, a data analyst, for the lanyard that hangs in his portfolio hero. The owner's note on
> the current card: "current lanyard front and backside is worst in the design" — he wants a
> world-class designer's credential, the kind of card a senior product designer would print for a
> conference or a studio open day, not a template business card.
>
> FORMAT AND PRESENTATION. One portrait card face, 5:7 aspect (the physical card is 1024×1440),
> shown straight-on and flat on a plain neutral studio backdrop (#e8e6e0), centred, filling about
> 82% of the canvas height. No perspective, no tilt, no lanyard, no clip, no hands, no browser
> chrome, no device frame, no page nav or footer around it. This is print artwork for a physical
> object, not a website. Softly rounded corners, about 5% radius. The card has a small strap slot
> near the top centre; reserve the top 13% of the face as clear margin (only a soft slot shadow, no
> text or important detail there). Safe margin 7% of the card width on the other three edges.
>
> THE OBJECT IN USE. The card hangs from a woven navy strap and swings gently; it can be flipped by
> the visitor. It is about 228px wide on desktop, 213px at tablet and 182px on a phone. At that size
> the front must read as: a name, an analyst identity, a stack, and an honest entry-level status — in
> two seconds. At full size it must reward a closer look with real craft. It is decorative on the
> site (every fact is repeated in the hero copy), so it may be bold, but it must never look fake or
> generic. It renders in both light and dark page themes; the artwork is the same object in both,
> lit differently, so contrast must come from the card itself, not from the page.
>
> EXACT CONTENT (FRONT). Use only this. Do not invent facts, dates, employers, metrics,
> testimonials, certificates, ID numbers, signatures or extra copy. Name: "Koushik C". Role: "Data
> Analyst". Stack: "SQL · Excel · Python". Degree: "MBA, Business Analytics". Status: "Entry level".
> Current post: "Junior Analyst · ObjectWays". Dates: "Aug 2026 – Present". Location: "Karur, Tamil
> Nadu, India". Allowed design labels: "Analyst profile", "Profile", "01 / 01", "2026", "Personal
> identity". Never print a phone number, an email address, a home address, a photo, a QR code, a
> barcode, a fake credential number or a fake signature. No fake charts.
>
> TYPOGRAPHY. Source Serif 4 for the name and display lines; Inter for reading text; JetBrains Mono
> for labels, indices, dates and annotations. This is the portfolio's type system and the card must
> belong to it. Build a real hierarchy: the name is dominant, the role is second, the stack is
> third, the supporting data is quiet. On a 1024px-wide card the name should be roughly 150–190px;
> no text smaller than 26px equivalent.
>
> PALETTE. Warm paper #f4f0e6 and #fbf8f1; ink #17191e; navy #13213c; muted #565a63; signal blue
> #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairlines #e2e0d8. Pure #ffffff only as a
> tiny highlight, never as the card ground.
>
> APPROVED REFERENCE. The portfolio's approved language is "Editorial Swiss Ledger": warm paper,
> ivory plates, navy ink blocks, Source Serif 4 display, Inter reading text, JetBrains Mono labels,
> 1px hairlines, one thin accent per fact, registration marks, ruler ticks, tabular figures, calm
> density. The card must feel like a physical artifact from that same studio, not a different
> brand.
>
> CRAFT AND QUALITY BAR. Real grid, optical alignment, correct small caps, tabular figures,
> generous margins, hairline rules, one considered detail system (registration marks, ruler ticks,
> a seal, a foil-stamp or security-print texture) only where it earns its place. No generic template
> cards, no Material palette, no SaaS dashboard chrome, no emoji, no clip art, no fake texture noise
> that would muddy at 228px. The back face is designed in the same run, so the two faces must read
> as one object.
>
> MOTION INTENT. Show the resting state. The card will swing and flip in the build; do not bake in
> blur, glow or motion trails. Avoid detail that only works at large size.
>
> RESPONSIVE INTENT. The artwork is a fixed 5:7 print surface; it scales as one object, it does not
> reflow. The design must hold at 182px (phone), 213px (tablet) and 228px (desktop): the name and
> role must still read, the stack must not turn to mush, and the quiet details may become texture at
> the smallest size.

**Back common body (verbatim):**

> CARD FACE ARTWORK — DESIGN REVIEW ROUND 1. Design the BACK face of a physical ID badge for
> Koushik C, a data analyst, for the lanyard that hangs in his portfolio hero. The owner's note on
> the current card: "current lanyard front and backside is worst in the design" — he wants a
> world-class designer's credential, the kind of card a senior product designer would print for a
> conference or a studio open day, not a template business card.
>
> FORMAT AND PRESENTATION. One portrait card face, 5:7 aspect (the physical card is 1024×1440),
> shown straight-on and flat on a plain neutral studio backdrop (#e8e6e0), centred, filling about
> 82% of the canvas height. No perspective, no tilt, no lanyard, no clip, no hands, no browser
> chrome, no device frame, no page nav or footer around it. This is print artwork for a physical
> object, not a website. Softly rounded corners, about 5% radius. The card has a small strap slot
> near the top centre; reserve the top 13% of the face as clear margin (only a soft slot shadow, no
> text or important detail there). Safe margin 7% of the card width on the other three edges.
>
> THE OBJECT IN USE. The card hangs from a woven navy strap and swings gently; it can be flipped by
> the visitor. It is about 228px wide on desktop, 213px at tablet and 182px on a phone. The back is
> the reward for flipping it: at 228px it must read as a toolkit and a direction, and at full size
> it must reward a closer look with real craft. It is decorative on the site (the same facts live
> elsewhere), so it may be bold, but it must never look fake or generic. It renders in both light
> and dark page themes; the artwork is the same object in both, lit differently, so contrast must
> come from the card itself, not from the page.
>
> EXACT CONTENT (BACK). Use only this. Do not invent facts, dates, employers, metrics, testimonials,
> certificates, ID numbers, signatures or extra copy. Section label: "Core toolkit" and "04 tools".
> Tool 1: "SQL" — "Databases & querying". Tool 2: "Excel" — "Advanced · data cleaning". Tool 3:
> "Python" — "Scripting · automation". Tool 4: "PostgreSQL" — "Databases & querying". Target roles:
> "Data Analyst", "Business Analyst", "MIS Analyst". Languages: "English · Tamil". Relocation:
> "Chennai · Bengaluru · Coimbatore". Links: "github.com/koushik-exe",
> "linkedin.com/in/koushik-c-data-analyst". Current: "Junior Analyst · ObjectWays", "Aug 2026 –
> Present". Allowed design labels: "Reverse", "02 / 02", "Target roles", "Links", "Open to
> relocate", "Profile". Never print a phone number, an email address, a home address, a photo, a QR
> code, a barcode, a fake credential number or a fake signature. No fake logos, no fake charts.
>
> TYPOGRAPHY. Source Serif 4 for display lines and tool names where they are large; Inter for
> reading text; JetBrains Mono for labels, indices, dates, links and annotations. This is the
> portfolio's type system and the card must belong to it. Build a real hierarchy: the toolkit is the
> headline system, the target roles are the second block, the links are a quiet colophon. No text
> smaller than 26px equivalent on a 1024px-wide card, except the two links which may sit at 22–24px
> as texture.
>
> PALETTE. Warm paper #f4f0e6 and #fbf8f1; ink #17191e; navy #13213c; muted #565a63; signal blue
> #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairlines #e2e0d8. Pure #ffffff only as a
> tiny highlight, never as the card ground.
>
> APPROVED REFERENCE. The portfolio's approved language is "Editorial Swiss Ledger": warm paper,
> ivory plates, navy ink blocks, Source Serif 4 display, Inter reading text, JetBrains Mono labels,
> 1px hairlines, one thin accent per fact, registration marks, ruler ticks, tabular figures, calm
> density. The card must feel like a physical artifact from that same studio, not a different
> brand.
>
> CRAFT AND QUALITY BAR. Real grid, optical alignment, correct small caps, tabular figures,
> generous margins, hairline rules, one considered detail system (registration marks, ruler ticks,
> a seal, a foil-stamp or security-print texture) only where it earns its place. No generic template
> cards, no Material palette, no SaaS dashboard chrome, no emoji, no clip art, no fake texture noise
> that would muddy at 228px. The front face is designed in the same run, so the two faces must read
> as one object.
>
> MOTION INTENT. Show the resting state. The card will swing and flip in the build; do not bake in
> blur, glow or motion trails. Avoid detail that only works at large size.
>
> RESPONSIVE INTENT. The artwork is a fixed 5:7 print surface; it scales as one object, it does not
> reflow. The design must hold at 182px (phone), 213px (tablet) and 228px (desktop): the four tool
> names and the three target roles must still read, and the links may become texture at the smallest
> size.

**A front direction (verbatim):**

> DIRECTION — CREDENTIAL 01, THE EDITORIAL LEDGER. A warm-paper credential in the site's Editorial
> Swiss Ledger language. A narrow navy #13213c masthead runs across the card just under the slot,
> with "ANALYST PROFILE" in JetBrains Mono at the left and "01 / 01" at the right, divided by a thin
> paper hairline. Below the masthead, the name "Koushik C" in very large Source Serif 4, tight
> tracking, near-black ink, with a thin navy rule under it. Then "Data Analyst" as a confident Inter
> caps line with a short signal-blue accent bar. A three-row ruled data ledger follows, each row a
> mono caption and a value: "STACK" / "SQL · Excel · Python"; "DEGREE" / "MBA, Business Analytics";
> "STATUS" / "Entry level". At the bottom, above a final hairline, the current post "Junior Analyst
> · ObjectWays" and "Aug 2026 – Present" on the left, the location "Karur, Tamil Nadu, India" on the
> right, and a small "KC" monogram square or a circular seal in the corner. One accent only: signal
> blue. Calm, precise, expensive; the sibling of the site's ink-ledger "At a glance" plate.

**A back direction (verbatim):**

> DIRECTION — CREDENTIAL 01, THE INK REVERSE. The back is the navy #13213c reverse of the paper
> front: a solid ink field with warm-paper #fbf8f1 type, like the site's ink poster. A mono header
> row reads "CORE TOOLKIT" at the left and "04 TOOLS" at the right under a light hairline. Below
> it, a ruled table of four tools, each row an index "01"–"04" in signal blue, the tool name large,
> and a mono descriptor: "SQL" / "DATABASES & QUERYING"; "Excel" / "ADVANCED · DATA CLEANING";
> "Python" / "SCRIPTING · AUTOMATION"; "PostgreSQL" / "DATABASES & QUERYING". Then a hairline and a
> "TARGET ROLES" block with "Data Analyst", "Business Analyst", "MIS Analyst" as three ruled rows.
> At the bottom, a quiet footer with "English · Tamil", "Chennai · Bengaluru · Coimbatore" and the
> two links in mono, plus "Junior Analyst · ObjectWays" and "Aug 2026 – Present". One signal-blue or
> brass accent, no second accent. No fake logos. It must feel like the same physical card as the
> warm-paper front, just turned over.

**B front direction (verbatim, the regenerated call):**

> DIRECTION — INSTRUMENT SPECIMEN. The front is a technical specimen sheet, printed on warm paper,
> for an analyst's credential. No solid masthead band. A fine 8-column grid is visible only at the
> edges; small registration crosses sit at the corners; ruler ticks run down the right edge. A
> vertical spine label "PERSONAL IDENTITY SYSTEM" runs up the FAR-LEFT margin, outside the content
> column, rotated 90 degrees, and it must never overlap the name, the channels or any other text.
> The name "Koushik C" is the dominant specimen, set large in Source Serif 4, with a tiny
> superscript index "01" before it, and "Data Analyst" beneath in mono with a hairline underline.
> Below, the stack is drawn as three labelled channels — SQL, Excel, Python — each with a tiny
> bespoke instrument glyph, a channel letter, and a thin rule, like a calibration certificate, in
> signal blue, brass and teal. The bottom block carries "MBA, Business Analytics", the "Entry level"
> status as a small stamped tag, and "Junior Analyst · ObjectWays" with "Aug 2026 – Present", then
> "Karur, Tamil Nadu, India" as a quiet mono footer. Ink #17191e on paper, navy rules, one accent per
> channel. Engineered, annotated, precise; not a dashboard, not a form.

The superseded first B front used the same paragraph without the far-left-margin sentence; its
spine label landed on top of the SQL row.

**B back direction (verbatim):**

> DIRECTION — INSTRUMENT INVENTORY. The back is the paper technical inventory that completes the
> specimen sheet. Keep the warm paper, the fine edge grid, the registration crosses, the ruler
> ticks, and a vertical spine label in the FAR-LEFT margin only, rotated, never overlapping
> content. A mono header reads "CORE TOOLKIT" at the left and "04 TOOLS" at the right under a
> hairline. The four tools are measured rows in a ruled table: index "01"–"04", the tool name large,
> its mono descriptor, and a tiny bespoke instrument glyph with a short tick scale per row, one
> accent per tool — signal blue, brass, teal, graphite. Then "TARGET ROLES" as three ruled rows:
> "Data Analyst", "Business Analyst", "MIS Analyst". Then a compact two-column colophon:
> "LANGUAGES" / "English · Tamil" and "OPEN TO RELOCATE" / "Chennai · Bengaluru · Coimbatore"; below
> it, "Junior Analyst · ObjectWays" / "Aug 2026 – Present"; at the very bottom, the two links in
> small mono. Engineered and annotated, not a form, not a dashboard.

**C front direction (verbatim):**

> DIRECTION — INK POSTER. The front is a bold ink poster printed on the card: a full navy #13213c
> field edge to edge, with a very subtle security-print texture. An oversized warm-paper "Koushik C"
> is the hero, set in Source Serif 4, with a tiny mono superscript "01". "Data Analyst" sits in a
> narrow warm-paper band that crosses the card below the name, with navy text and a short brass
> rule. A huge ghosted "KC" monogram is embossed into the navy as a tonal watermark behind the name,
> subtle enough to read as texture. Near the bottom, a warm-paper strip carries "SQL · Excel ·
> Python" in mono, and a small paper tag carries "ENTRY LEVEL"; below the strip, "MBA, Business
> Analytics", then "Junior Analyst · ObjectWays", "Aug 2026 – Present" and "Karur, Tamil Nadu, India"
> in light mono on the navy. One signal-blue or brass foil accent line. High contrast, confident,
> poster-like, still restrained. It must not look like a dark dashboard or a night-mode website.

**C back direction (verbatim):**

> DIRECTION — POSTER REVERSE. The reverse is warm paper with a bold editorial poster layout that
> answers the ink front. A mono header reads "CORE TOOLKIT" at the left and "04 TOOLS" at the right
> over a heavy-to-thin rule. Below it, four oversized rows: a huge Source Serif 4 numeral "01"–"04"
> in navy at the left, the tool name large in Source Serif 4, and the mono descriptor beneath it —
> "SQL" / "Databases & querying"; "Excel" / "Advanced · data cleaning"; "Python" / "Scripting ·
> automation"; "PostgreSQL" / "Databases & querying". The rows are divided by thick-thin rules, not
> boxes. A navy #13213c band fills the lower third: inside it, "TARGET ROLES" in light mono, the
> three roles "Data Analyst", "Business Analyst", "MIS Analyst" in warm-paper serif, then "English ·
> Tamil" and "Chennai · Bengaluru · Coimbatore" in small light mono, and the two links in signal
> blue at the very bottom. Just above the band, in ink, sits "Junior Analyst · ObjectWays" and "Aug
> 2026 – Present". One brass accent rule. Poster energy, editorial order, no dashboard chrome.

### Honesty notes

- All three backs print only published facts. No mock invents an employer, date, metric, client,
  credential or logo.
- `01 / 01`, `01`, `02 / 02`, `REVERSE`, `CH · A/B/C`, `04 TOOLS` and `PERSONAL IDENTITY SYSTEM`
  are design labels, not facts.
- No mock prints a phone number, email address or home address. The location is the published
  `Karur, Tamil Nadu, India`.
- The cards are decorative; the same facts stay in the hero copy, so nothing on the card is the only
  place a keyboard or screen-reader user can read it.

### State

No screen was attached. No `src/` file was touched. The owner has not chosen a pair yet.

---

## 2026-12-08 � Home hero lanyard card faces, round 3 freehand (generated, not attached)

Owner note: the round 2 pair was "soo worst". His instruction was to stop constraining the model:
"use a freedom prompt, just give the full freedom to the stitch to design, dont mention any color
anything � dont use lot of rules means it will restrict and then quality will damage". So round 3
drops the palette, typography, grid, detail-layer and vertical-budget sections entirely and keeps
only the object, the facts, the portrait space and the employer logo space.

Four complete pairs were generated (eight screens). None was attached and no `src/` file changed.

| Pair | Front | Back | Design system |
| --- | --- | --- | --- |
| A freehand | `screens/55b2c814b09a4645a330dd31e787579c` | `screens/01f2300c70b44161a24cf1df82085422` | Editorial Swiss Ledger |
| B sculptural | `screens/92b50a8f9c1a44a8865569bce5e2542b` | `screens/bec64a48fe814cbab93e8d15729eaf60` | Editorial Swiss Ledger |
| C quiet | `screens/bc10b7480f97412790d0805888b772d5` | `screens/f2632416e4a94e599e629c21d2808496` | Editorial Swiss Ledger |
| D unconstrained | `screens/9509eb6b673e4d8aa8f184ed64854b0f` | `screens/11c78c310cdd49458ac63cbfe13cd26a` | none attached |

Render 2560�2048, `DESKTOP`, `GEMINI_3_8_FLASH`. Attached: no. Review PNGs:
`C:\Users\Koushik\Desktop\lanyard-card-review-r3\`.

### Review PNGs

| # | File | Face |
| --- | --- | --- |
| 01 | `01-front-freehand.png` | A front |
| 02 | `02-back-freehand.png` | A back |
| 03 | `03-front-sculptural.png` | B front |
| 04 | `04-back-sculptural.png` | B back |
| 05 | `05-front-quiet.png` | C front |
| 06 | `06-back-quiet.png` | C back |
| 07 | `07-front-no-system.png` | D front |
| 08 | `08-back-no-system.png` | D back |

### Prompts (verbatim)

**Shared facts block, used by all four pairs:**

> Facts you may print, and nothing else invented:
> Front � Koushik C � Data Analyst � SQL � Excel � Python � MBA, Business Analytics � Entry level �
> Junior Analyst at Objectways Technologies � Aug 2026 � Present � Karur, Tamil Nadu, India.
> Back � Core toolkit: SQL, Excel, Python, PostgreSQL � Target roles: Data Analyst, Business
> Analyst, MIS Analyst � English, Tamil � Open to Chennai, Bengaluru, Coimbatore �
> github.com/koushik-exe � linkedin.com/in/koushik-c-data-analyst.
>
> No phone number, no email address, no home address, no fake ID numbers, no barcodes, no QR codes,
> no invented logos, no made-up metrics.
> His own photograph goes in the portrait area on the front � he will drop it in himself, so leave
> that space and don't draw a realistic face. Reserve a small correct place for his employer
> Objectways Technologies' logo; the real file replaces it later.
> Show each face flat and straight-on as a portrait card artwork, 5:7.

**A freehand � verbatim:**

> Design a real physical ID badge for Koushik C, a data analyst � front and back � the badge that
> hangs on the lanyard in his portfolio hero. This is his portfolio's most visible object, so make it
> the most beautiful analyst credential you can imagine: world-class designer level, the kind of card
> a great studio would print for its own people.
>
> You have complete creative freedom. Choose everything yourself � the layout, the grid, the type,
> the colour, the material, the texture, the print techniques, the details. Take a real risk.
> Surprise me. Don't imitate a template business card or a corporate security pass, and don't hold
> back on richness or craft.
>
> The front should carry his face and his identity, and a large clear portrait area where his own
> photograph will sit � he will drop it in himself, so leave the space for it and don't draw a
> realistic face.
>
> [shared facts block]
>
> This screen is the FRONT face. / This screen is the BACK face.

**B sculptural � verbatim:**

> Design a real physical ID badge for Koushik C, a data analyst � front and back � the badge that
> hangs on the lanyard in his portfolio hero. It is the most visible object in his portfolio. Make
> this one daring and sculptural � a card that looks collected, not issued. Real print craft, texture
> and one idea carried all the way through both faces. You have complete creative freedom over
> layout, type, colour, material and detail. Take a real risk, surprise me, and don't imitate a
> template business card or a corporate security pass.
>
> [shared facts block]
>
> This screen is the FRONT face. / This screen is the BACK face.

**C quiet � verbatim:**

> Design a real physical ID badge for Koushik C, a data analyst � front and back � the badge that
> hangs on the lanyard in his portfolio hero. It is the most visible object in his portfolio. Make
> this one quiet, precise and expensive � the credential of a design studio that never raises its
> voice. Restraint is the flex: every millimetre considered, nothing extra, nothing missing. You have
> complete creative freedom over layout, type, colour, material and detail. It should look
> inevitable, like the only right answer.
>
> [shared facts block]
>
> This screen is the FRONT face. / This screen is the BACK face.

**D unconstrained � verbatim:** the A paragraph, with the creative-freedom sentence shortened to
"Complete creative freedom � layout, type, colour, material, print technique, detail. Take a real
risk. Surprise me.", and **no** `designSystem` argument on the call.

### What the renders show

- A front: name pushed to the bottom, a large empty paper field above it, and the employer reduced
  to a text row. Clean, but emptier than round 2.
- A back: light-blue ground, a four-cell toolkit table, three chip-style target roles. Reads like a
  web settings panel, not print.
- B front: giant empty portrait box dominating the top half; body copy cramped into the bottom third.
- B back: navy, four tools in a 2�2 cell table, everything low-density; no craft detail.
- C front: a fair quiet layout, but the employer space is an empty dashed rectangle and the card has
  no signature detail.
- C back: a plain ruled list with the links wrapping mid-word.
- D front: **clipped** � the location line and the last ledger row fall off the bottom edge.
- D back: navy with numbered sections and a faint grid; the strongest of the eight, still a UI list.

### Finding

Dropping every constraint made the output *plainer*, not better. With no format sentence Stitch
returns a web page layout at 5:7 proportions: boxes, chips, empty portrait frames, and in D an actual
overflow. The card-like renders in rounds 1�2 came from the sentences that describe the object as
print artwork; those are format instructions, not taste restrictions. Style freedom and format
specificity are independent levers.

### State

No screen was attached. No `src/` file was touched. No pair chosen.

---

## 2026-12-08 - Home hero lanyard card faces, round 4 owner-supplied pair (authored, not generated)

The owner stopped the Stitch rounds and supplied his own Stitch-made pair directly: two flat HTML
files, one front and one back, with his own square photograph already placed in the front's portrait
area. This run has **no MCP prompt, no screen resource and no attach step**. Nothing was generated and
nothing was verified through `list_screens` or `get_project`; the source pair arrived in the chat, so
this entry records what the build took from it, not a generation run.

The sources were rebuilt, not shipped. The mock's Tailwind CDN, scripts, flip/copy buttons, hover
states and page chrome were stripped, and the two faces were re-authored at the card's real CSS size
(440 x 618.75) inside `scripts/lanyard-faces/`. Both faces render to 1024 x 1440 with Playwright and
become the canvas textures at `public/lanyard/card-front.png` and `card-back.png`.

| Item | Front | Back |
| --- | --- | --- |
| Surface | Porcelain mesh `#F8FAFC` | Deep navy `#070B14` |
| Adopted | Arch portrait mask, 1:1 inner frame, top bar, grid, ID tags, `Data Analyst / SQL / Python` skill dock, `AUG 2026 -> PRESENT` | `OPEN TO ROLES`, the summary line, target-role ledger, tool ledger, printed GitHub / LinkedIn / previous-portfolio URLs, relocation footer |
| Rejected | The mock's buttons, flip affordance, copy controls, page background, CDN scripts | The same interactive chrome; the illustrative username row that did not exist in `PROFILE.md` was replaced with the real printed URLs |
| Facts | `Koushik C`, `Junior Analyst`, Karur, `AUG 2026 -> PRESENT`, MBA not printed on this face | `Data Analyst`, `Business Analyst`, `MIS Analyst`; `SQL`, `Python`, `Excel`, `PostgreSQL`; Chennai, Bengaluru, Coimbatore |

Type stays Syne 800 / Inter / IBM Plex Mono in the face sources only; the fonts load during render and
are not bundled at runtime. The 3D card owns the flip, so no face carries its own. The die-cut slot is
cut by the card geometry, and the artwork keeps its top margin clear below 54px so the slot never
crosses ink. The portrait frame normalises to `{x:0.2, y:0.2162, w:0.6, h:0.4267}` and the inner frame
is authored 264 x 264, so a square photo is never stretched.

### State

Both faces are rendered and committed as PNGs; the raw `portrait.png` stays gitignored. The live hero
was verified at 1280, 768 and 375 in both themes, including the front/back flip. There is no MCP screen
resource for this pair and none is claimed.

---

## 2026-12-09 - About cover, open commission (two runs, owner supplied the chosen markup)

Two `generate_screen_from_text` calls in one exploration, both desktop, both sent the same brief. The
owner then supplied a third composition as raw HTML in chat (`implement these design ...`). That
markup, not either saved render, is what the build follows, and it has **no screen resource**; none is
claimed here.

| Field    | Run A                                                                                 | Run B                                                                                                                       |
| -------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Project  | `projects/6933515575429052811` - "Koushik Portfolio - About Cover"                     | `projects/2023924977042587867` - "Koushik Portfolio - About Cover Study" (created by the call)                                |
| Screen   | `projects/6933515575429052811/screens/a94cbfe05f284000b02293ac4b25c978`                | `projects/2023924977042587867/screens/1a19cb2b189440e5abae6b7b2173c1c6`                                                      |
| Render   | 2560x2048, `DESKTOP`, `GEMINI_3_8_FLASH`                                               | 2560x2048, `DESKTOP`, `GEMINI_3_8_FLASH`                                                                                     |
| Attached | `npm run stitch:attach`, label "About Cover - Open Commission", 1280 wide              | `npm run stitch:attach`, label "About Opening - Freedom", 1280 wide                                                           |
| Verified | `list_screens` and `get_project` agreed before the attach was claimed                  | same                                                                                                                         |
| Saved as | `docs/stitch-review/2026-12-09-about-cover-freedom/about-cover-freedom.png` / `.html`  | `docs/stitch-review/2026-12-09-about-cover-freedom/freedom-study.png` / `.html`                                               |

### Prompt (verbatim, run A)

> OPEN COMMISSION — COMPLETE CREATIVE FREEDOM.
>
> You are one of the world's best editorial designers and art directors, working at the level of the strongest independent studios and an Awwwards Site of the Day jury. This is not a template exercise. You have complete freedom over layout, colour, typography, texture, composition and visual metaphor. Invent the idea that makes this person memorable and credible. Surprise me.
>
> === THE WORK ===
> Design the opening section of a personal About page for Koushik C, an entry-level data analyst in Karur, Tamil Nadu, India. The audience is recruiters and hiring managers. The tone is credible, precise and quietly confident — not flashy, not corporate stock, not a startup landing page.
>
> === THE JOB OF THIS SECTION ===
> It is the first thing a recruiter reads on the About page. It answers one question — how does this person work? — and it makes them want to read the four parts that follow: 01 Experience, 02 Skills, 03 Education, 04 Selected work.
>
> === WHAT IS TRUE (use only these facts; invent nothing) ===
> - Koushik C, entry-level data analyst, Karur, Tamil Nadu, India.
> - Junior Analyst at ObjectWays, Karur (Aug 2026 – present, on-site), working on AI data annotation and quality for egocentric (first-person image and video) and NLP text projects.
> - MBA in Business Analytics; earlier a B.Com in Computer Applications.
> - Tools: SQL, PostgreSQL, Python, advanced Microsoft Excel, Power BI basics; n8n, Ollama, Google Sheets.
> - Earlier role: Client Support Associate for Airtel, Bengaluru — 30 to 100+ inbound calls a day across four service lines: postpaid, prepaid, DTH, Wi-Fi/broadband.
> - Published projects: FileFlow (Python file organiser with duplicate detection and automated reports), AI Career Platform v2 (n8n + Ollama job-search automation), Developer portfolio (HTML + Tailwind).
> - Open to relocate to Chennai, Bengaluru and Coimbatore.
> - Never include a phone number, a personal email, a home address, invented metrics, invented employers or testimonials.
>
> === EXACT COPY (must appear verbatim) ===
> Masthead: "About" · "Koushik C" · "Open to relocate"
> Headline: "I check the data first, then build the analysis on top of it."
> Lead: "Junior Analyst at ObjectWays in Karur, working on AI data annotation and quality across egocentric image, video and NLP projects. MBA in Business Analytics, with hands-on SQL, Excel and Python."
>
> === HARD NO ===
> - No terminal, no code editor, no command line, no console window, no dark developer-tool panel, no syntax-highlighted code, no monospace console blocks. This person is not a developer and the design must not read as software.
> - No giant name poster, no role line, no target-role chips, no call-to-action buttons.
> - No stock photography, no avatars, no AI-generated portraits.
> - No emoji as icons, no lorem ipsum, no purple gradient blobs, no floating glass cards, no three-feature icon row.
> - No text below 12px except small uppercase meta labels.
>
> === DESIGN LAW (accessibility and quality, non-negotiable) ===
> 1. Accessibility: contrast at least 4.5:1 for text, visible keyboard focus, semantic heading order.
> 2. Touch and interaction: 44x44px minimum targets, 8px+ spacing between controls.
> 3. Performance: no layout shift; reserve space for anything that loads.
> 4. Style: one coherent visual system; icons as SVG only.
> 5. Layout: no horizontal scroll at any width; no fixed pixel page width.
> 6. Typography and colour: body text at 16px or larger; semantic colour roles; no grey-on-grey.
> 7. Motion: restrained and meaningful; the static frame must read correctly with motion switched off.
> 8. Navigation: predictable and uncluttered.
> 9. Data: any chart, number or diagram must be honestly labelled.
>
> === RESPONSIVE BEHAVIOUR ===
> Design for 1280, and describe how the idea collapses to 768 and 375 without losing its character: a single column on small screens, a smaller type scale, no horizontal page scroll, the same content.
>
> === DELIVERABLE ===
> One desktop screen, 1280px wide, showing only this opening section of the About page. It can be tall, but it is one section — not a full page. Choose the theme that best serves the idea: a warm printed page or a night-ink page are both allowed, but if you go dark it must feel like print or ink, never like software.

Run B sent this text character for character - 4,308 characters in both, compared before this entry was
written. Only the call wrapper differs, because B created its own project first.

### What the brief got wrong, and what the mocks inherited

The "what is true" list above carried two facts that `PROFILE.md` does not support: `Power BI basics` on
the tools line, and `a B.Com in Computer Applications` on the education line. Both renders repeated them,
and run B also invented an `anomaly screening` step. The build drops all three; the toolkit chip is
`Google Sheets` and the education line comes from `PROFILE.md` lines 69-71.

### Owner-supplied composition and what the build took

The pasted markup ran on the Tailwind CDN, Material Symbols and Google Fonts, and wrapped its own hero
in `min-h-screen`. It contributed the strongest idea of the three: a warm paper cover with a serif
headline under an ochre marker pass, a three-fact row, a single CTA, a skills bento card with a cadence
strip, and a 01-04 section nav at the foot.

- Adopted: the masthead, the `KC` badge, the marker on "the analysis", the ochre-ruled lead, the
  current-role / degree / location row, the card header, the 14-column cadence strip, the grouped
  toolkit, and the bottom index.
- Rejected: the CDN Tailwind runtime, Material Symbols, the Google Fonts links, the "GitHub & Technical
  Skills" framing and its `ACTIVE REPO` pill (nothing here is a repository), the per-cell tooltips that
  named invented counts ("2 QA checks", "19 annotations", "14 Python runs"), the `Power BI` chip,
  `min-h-screen` with `justify-between`, and the duplicate index that the page already rendered.
- Rebuilt in this stack: theme tokens instead of raw hexes (`--primary`, `--border`, `--highlight`,
  `--heat-0..3`, with `.dark` values), `lucide-react` in place of Material Symbols, and the card retitled
  "Technical skills" with an "Open to work" pill. The cadence strip is now a labelled illustration: an
  `role="img"` label, an "Illustrative" tag, and a visible "Sample pattern - not activity data" line,
  with no numeric tooltips and no GitHub or commit claim. The section takes its height from content rather
  than a viewport minimum, so a tall desktop window does not open a dead gap above the section nav, and
  the 01-04 nav replaces the separate `AboutIndex` component.

### State

`src/components/about/about-hero.tsx` is the built cover; `src/components/about/about-index.tsx` and
`src/components/about/workbench.tsx` (the abandoned terminal direction, never imported) are deleted.
`npx tsc --noEmit`, `npm run lint` and `npm run build` pass. The built `/about` HTML carries one `h1`,
no "Power BI", one "Illustrative" strip, and working anchors to all four parts. Both themes were
screenshotted at 375, 768 and 1280 (`impl-*.png` beside the references) with no horizontal overflow; the
dark marker uses `--ochre-700` under slate text at 4.2:1 on a 34px+ heading.


## 2026-12-09 - About part 01, Experience (two runs; owner supplied the chosen markup)

Two `generate_screen_from_text` calls in one exploration, both desktop, both sent the same brief, then
attached back-to-back. The owner then pasted a third composition as raw HTML in chat. That markup, not
either saved render, is the build source, and it has **no screen resource**; none is claimed here.

| Field         | Run A                                                                         | Run B                                                                          |
| ------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Project       | `projects/2023924977042587867` - "Koushik Portfolio - About Cover Study"      | same                                                                           |
| Design system | `assets/70799de3bb45410d925481803ddc40ad`                                     | same                                                                           |
| Screen        | `projects/2023924977042587867/screens/a781084132464897af7897a4fecac26a`       | `projects/2023924977042587867/screens/1590532a888d4585b3b52bd0d8d08dbb`        |
| Render        | 2560x2550 saved PNG, `DESKTOP`                                                | 2560x2420 saved PNG, `DESKTOP`                                                 |
| Attached      | `npm run stitch:attach`, label "About 01 Experience - A", 1280 wide           | `npm run stitch:attach`, label "About 01 Experience - B", 1280 wide            |
| Verified      | `list_screens` and `get_project` agreed before the attach was claimed         | same                                                                           |
| Saved as      | `docs/stitch-review/2026-12-09-about-experience/experience-a.png` / `.html`   | `docs/stitch-review/2026-12-09-about-experience/experience-b.png` / `.html`    |

### Prompt (verbatim, run A)

> MASSIVE BRIEF — ABOUT PAGE, PART 01: EXPERIENCE
>
> You are designing ONE section of a personal portfolio site for Koushik C, an entry-level data analyst in Karur, Tamil Nadu, India. The audience is recruiters and hiring managers for Data Analyst, Business Analyst and MIS Analyst roles. This is a design-review exploration: the strongest interpretation of the section, not a variation of a generic card grid.
>
> === WHERE THIS SECTION SITS ===
> The screen is part 01 of four on the About page, directly below an approved cover that already belongs to this project's design system: warm paper, a navy serif headline with an ochre italic marker, a technical-skills card, and a numbered 01–04 index at its foot. Your section must read as the next spread of the same printed record. Below it come 02 Skills, 03 Education, 04 Selected work. Do not repeat the cover, do not repeat the index at the bottom, and do not restate the profile summary.
>
> === THE SECTION'S JOB ===
> Make two short employments read as one credible working record: what each role was, where, when, and what the day-to-day work actually involved. A recruiter should grasp the whole career in about ten seconds and still be able to read every responsibility without hunting. This is an entry-level profile: the design must feel precise and well-kept, never inflated into seniority.
>
> === EXACT COPY (use verbatim) ===
> Label: "01 / Experience"
> Heading: "Two roles, one throughline"
> Intro: "Annotation quality at ObjectWays, and a customer-facing record at Altruist: both are about listening closely, following a standard and keeping detail consistent."
>
> Role one
> Category: "Analyst"
> Status: "Current"
> Title: "Junior Analyst"
> Organisation: "ObjectWays · Karur (on-site)"
> Dates: "Aug 2026 – Present"
> Responsibilities:
> 1. "Annotate and review egocentric image and video data and NLP text data for AI training projects, following detailed project guidelines and annotation standards."
> 2. "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks."
> 3. "Work to daily quality and productivity targets, coordinating with the team to meet project deadlines."
>
> Role two
> Category: "Customer-facing"
> Status: "Past"
> Title: "Business Associate"
> Organisation: "Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru (on-site)"
> Dates: "Aug 2025 – Jan 2026"
> Responsibilities:
> 1. "Handled 30 to 100+ inbound calls a day, depending on call flow."
> 2. "Resolved queries and complaints across four service lines: postpaid, prepaid, DTH, and Wi-Fi/broadband."
> 3. "Trained on the email support process before moving to voice. The role strengthened communication, active listening and problem solving under pressure."
>
> "Analyst" and "Customer-facing" are the only categories that exist.
>
> === WHAT IS TRUE ===
> Only the copy above. There are exactly two roles, two employers, those dates, and those responsibilities. Do not invent metrics, team sizes, promotions, tools, certifications, clients or outcomes. "30 to 100+ calls a day" is the only number. No company marks or logos: Altruist and Airtel are real trademarks and must not be drawn, approximated or imitated.
>
> === VISUAL SYSTEM (approved) ===
> Warm printed page, not a SaaS dashboard. Light surface paper #F4F0E6, cards #FDFCF8, navy ink #13213C, secondary ink #565A63, hairline #E2E0D8, ochre highlight #F5C97B. Section accents drawn from the same record palette: blue #4A6AA8, brass #B5833C, teal #3C7C8C, graphite #6A675F. Headings in a Source Serif 4 semibold with tight tracking; body in Inter at 15–17px; labels in JetBrains Mono 11px, uppercase, 0.16em tracking. 6px radius, 1px hairlines, almost no shadow. 12-column grid, 75rem max width, 20/32/48px gutters. A matching night-ink theme exists (#070A12 ground, #12161E cards, #ECEDEF text, #A3A9B5 secondary, deep ochre accent); the light paper is the render.
>
> === COMPOSITION ===
> Open with the same ruled opener as the approved cover: the label in the left margin, the heading beginning at column 5, the intro beneath it. Then present the two roles as ONE continuous record rather than two identical boxes. The current role must dominate; the earlier role stays fully readable but secondary. A dated spine, a ledger with generous rules, or an asymmetric two-part composition are all valid; a two-card grid is the baseline to beat, not the target. The eye should travel in a clear chronological direction, and the section should end on a quiet full-width rule, not a floating card.
>
> === WHAT TO AVOID ===
> No invented facts, no skill bars, no fake charts, no logos, no photographs, no avatars, no testimonials, no glassmorphism, no purple gradients, no terminal or code-editor imagery, no lorem ipsum, no emoji, no giant name poster, no duplicate 01–04 index, no call-to-action unless it is honest.
>
> === MOTION INTENT ===
> Show the resting state with quiet cues. On scroll, the rules draw, rows settle a few pixels, and the current-role date marker brightens once. No loops, no parallax, no scroll-jacking. Reduced motion shows the final state immediately.
>
> === RESPONSIVE INTENT ===
> Design for 1280 first. At 768 it becomes one column: dates above titles, both roles full width, the opener label above the heading. At 375 the same single column with a 20px gutter, body at 15px or larger, no horizontal overflow at 320, 44px targets for anything interactive. The mock is a flat still; responsiveness is described, not delegated.
>
> === DELIVERABLE ===
> One desktop screen, 1280px wide, showing only the Experience section of the About page (opener plus both roles). It can be tall; it is one section, not a full page. Light paper theme.

### What the brief got wrong, and what the mocks inherited

- The brief's exact copy is PROFILE-accurate: both roles, both employers, the two date ranges and all six
  responsibilities. "30 to 100+ calls a day" is the only number, and both mocks kept it as a range.
- Neither mock invented a metric, employer, client, tool or outcome. Both kept the categories to
  "Analyst" and "Customer-facing".
- Both mocks avoided the two-equal-card baseline: A set the current role in a wide card with a left
  metadata rail and left the past role as a ruled row; B nested the current role in a bordered sheet with
  the organisation at the foot. Both were closer to one continuous record than to a grid, and neither
  added a filter, quick stats or disclosure panels.

### Owner-supplied composition and what the build took

The pasted markup is a third composition, not a saved candidate: a quick-stats strip, a
filter row (All Roles / Current / Past), two equal cards, skill tags and "View Role Details & Tools"
panels. The build follows its structure with these corrections:

- Adopted: the shared ruled opener used by the other About sections (part label in the left margin,
  heading and intro starting at column 5), the filter row, the two-column card pair, numbered
  responsibility rows and short static tag rows.
- Rejected: the quick-stats strip ("2 Roles", Current / Focus / Status and "Open to Relocate" - the last
  belongs to the cover), the `2 / 1 / 1` counts inside the filter pills, the "View Role Details & Tools"
  disclosures and their detail rows ("Client segment", "Channels"), the Material Symbols icons, the CDN
  Tailwind runtime and the raw Material blues.
- All six responsibility lines are the published `experience` bullets. The six tags are short
  paraphrases of the same lines ("Egocentric image & video", "NLP text annotation", "Quality checks",
  "30-100+ calls a day", "Voice & email support", "Active listening"); they are static labels, not
  buttons, so nothing pretends to be interactive.
- Rebuilt in this stack: site tokens (`--primary`, `--border`, `--muted-foreground`, `--highlight`,
  `--warning`), `lucide-react`, `aria-pressed` filter buttons and a `role="status"` line that announces
  "Showing N of 2 roles". The filter only hides a card on request; both roles are in the HTML before any
  script runs, so the no-JS view still shows the full record.
- Two deliberate divergences, both for consistency with the rest of the page: the opener uses the shared
  `AboutSectionHeader` instead of the pasted pill label, so Experience reads like Skills, Education and
  Selected work; and the cards stay a two-card grid, so "the current role must dominate" is carried by
  the ochre Current pill and the blue numerals rather than an ink plate. The owner chose the pasted
  filter-and-cards composition over both mocks.

### State

`src/components/about/experience-dossier.tsx` is the built section, between the cover and Skills.
`npx tsc --noEmit`, `npm run lint` and `npm run build` pass. The built `/about` HTML carries one `h1`,
both roles, six numbered responsibilities and no "Power BI", no invented counts and no disclosure panels.
The section was screenshotted in both themes at 375, 768 and 1280 (`build-*.png` beside the references)
with no horizontal overflow; at 1280 the cards sit in two 544px columns, at 768 and 375 they stack. The
filter drops the view from two cards to one and flips all three `aria-pressed` states; with JavaScript
off the server HTML still shows two cards and six bullets; reduced motion removes the Current ping. The
tag row wraps to two lines at 375 by design.

## 2026-12-09 - About part 02, Skills (two runs; owner supplied the chosen markup)

Two `generate_screen_from_text` calls in one exploration, both desktop, both sent the same brief, then
attached back-to-back. The owner then pasted a third composition as raw HTML in chat. That markup, not
either saved render, is the build source, and it has **no screen resource**; none is claimed here.

| Field         | Run A                                                                         | Run B                                                                          |
| ------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Project       | `projects/2023924977042587867` - "Koushik Portfolio - About Cover Study"      | same                                                                           |
| Design system | `assets/70799de3bb45410d925481803ddc40ad`                                     | same                                                                           |
| Screen        | `projects/2023924977042587867/screens/85f92aef50d845359e73d6bbc2ab40af`       | `projects/2023924977042587867/screens/bf6f5645aa144d33b9c80ffe573af28f`        |
| Title         | "Koushik C — About Part 02: Skills"                                           | "Koushik C — About Part 02: Skills (Spec Sheet)"                               |
| Render        | 2560x3012 saved PNG, `DESKTOP`                                                | 2560x2742 saved PNG, `DESKTOP`                                                 |
| Attached      | `npm run stitch:attach`, label "About 02 Skills - A", 1280 wide               | `npm run stitch:attach`, label "About 02 Skills - B", 1280 wide                |
| Verified      | `list_screens` and `get_project` agreed; both screens on the canvas           | same                                                                           |
| Saved as      | `docs/stitch-review/2026-12-09-about-skills/skills-a.png` / `.html`           | `docs/stitch-review/2026-12-09-about-skills/skills-b.png` / `.html`            |

### Prompt (verbatim, run A)

> MASSIVE BRIEF — ABOUT PAGE, PART 02: SKILLS
>
> You are designing ONE section of a personal portfolio for Koushik C, an entry-level data analyst in Karur, Tamil Nadu, India, targeting Data Analyst, Business Analyst and MIS Analyst roles. The audience is recruiters and hiring managers. This is a design-review exploration: the strongest interpretation of this section, not a restyled list.
>
> === WHERE THIS SECTION SITS ===
> Part 02 of four on the About page. Above it is the approved Experience record: two roles as a ruled dossier with blue and brass figure plates. Above that, an approved cover: warm paper, navy serif headline with an ochre marker, a technical-skills card, and a numbered 01–04 index. Below this section: 03 Education and languages, 04 Selected work. Your section must read as the next spread of the same printed record, not a new template. Do not repeat the cover, the index or the role facts.
>
> === THE SECTION'S JOB ===
> Make a flat skill list feel like a real working toolkit: what Koushik works with, how the pieces fit, and where the analyst core sits. A recruiter should see the analyst core at a glance (SQL, Python, Excel), see PostgreSQL, Sheets and the automation tools as supporting instruments, and read every item without a legend. It must feel precise, annotated and well-kept, never inflated.
>
> === EXACT COPY (verbatim) ===
> Label: "02 / Skills"
> Heading: "A working toolkit"
> Intro: "The analyst core comes first: SQL, Python and Excel. Around it sit the automation tools and the communication habits that let the analysis reach a decision."
>
> Group 1 — "Databases and querying": "SQL", "PostgreSQL"
> Group 2 — "Programming": "Python" with detail "scripting, automation, file handling"
> Group 3 — "Data and spreadsheets": "Microsoft Excel" with detail "advanced", "Google Sheets", "Data cleaning", "Data analysis"
> Group 4 — "Analytics and automation": "Business analytics", "n8n" with detail "workflow automation", "Ollama" with detail "local LLMs"
> Group 5 — "Tools": "MS Word", "MS PowerPoint", "Canva"
> Group 6 — "Soft skills": "Communication", "Problem solving", "Critical thinking", "Adaptability", "Time management"
>
> Footer note: "Every skill listed here comes from the same inventory used across the site; nothing is rated beyond what the work demonstrates."
>
> === WHAT IS TRUE ===
> Only the copy above. "advanced" applies only to Microsoft Excel and is the only qualifier. There are no proficiency scores, percentages, years of experience per tool, certifications, course counts, tool counts or project outcomes to show. Do not add a project, employer, client or testimonial. No real logos or brand marks: draw type, rules and abstract plates only. Languages are taught by section 03, so do not add them here.
>
> === VISUAL SYSTEM (approved) ===
> Warm printed page, not a SaaS dashboard. Surface paper #F4F0E6; cards #FDFCF8; navy ink #13213C; secondary ink #565A63; hairline #E2E0D8; ochre highlight #F5C97B; record accents blue #4A6AA8, brass #B5833C, teal #3C7C8C, graphite #6A675F. Headings in Source Serif 4 semibold, tight tracking; body Inter 15–17px; labels JetBrains Mono 11px uppercase 0.16em. 6px radius, 1px hairlines, almost no shadow, 12-column grid, 75rem max width, 20/32/48px gutters. A night-ink theme exists; render the light paper.
>
> === COMPOSITION ===
> Open with the approved ruled opener: label in the left margin, heading beginning at column 5, intro beneath. Then build a toolkit spec sheet, not a card wall. Give the analyst core a large, deliberate anchor, and let the supporting groups read as annotated instruments around it. Small, precise plate details are the point: ruled figure captions, tiny node-and-connector diagrams, a spreadsheet lattice, a document/deck plate, an automation loop, tick marks, brackets, key lines, short spec rows. These plates are illustrations of the toolkit, never measured data, and must be captioned as such ("Fig. 01 / Query path", "Illustrative"). A working-loop strip (raw data → clean → analyse → business insight) is welcome as a labelled method line, using words already in the profile.
>
> One continuous composition, equal left and right edges, section ending on a full-width rule then the quiet footer note. A three-identical-card grid, a chip wall, or six equal rows are baselines to beat, not the target.
>
> === WHAT TO AVOID ===
> No skill bars, gauges, percentages, star ratings, radar or spider charts, score dials, leaderboards, heatmaps that imply activity. No invented counts or metrics. No logos, brand marks, software screenshots, terminal or code-editor imagery, purple gradients, glassmorphism, emoji, lorem ipsum. No duplicate 01–04 index, no call-to-action that isn't honest, no fake interactivity (no filter pills or tabs that do nothing).
>
> === MOTION INTENT ===
> Design the resting state with quiet cues: rules draw once, plates settle a few pixels, the core anchor gets one restrained emphasis. No loops, no parallax, no scroll-jacking. Reduced motion shows the final state immediately.
>
> === RESPONSIVE INTENT ===
> Design for 1280 first. At 768 the anchor and the supporting groups become one column with the opener label above the heading. At 375 the same single column, 20px gutter, body 15px or larger, no horizontal overflow at 320, 44px targets for anything interactive. The mock is a flat still; responsiveness is described, not delegated.
>
> === DELIVERABLE ===
> One desktop screen, 1280px wide, showing only the Skills section of the About page (opener, toolkit, footer note). It can be tall; it is one section, not a full page. Light paper theme.

### What the two mocks inherited

- Both mocks kept the published inventory exactly: six groups, every item, and "advanced" as the only
  qualifier, on Microsoft Excel. Neither added languages, scores, percentages, tool counts or logos.
- Both opened with the ruled opener (label in the left margin, heading at column 5), kept the
  `raw data → clean → analyse → business insight` method line and closed on the inventory note.
- A anchored the core in a full-width panel, then repeated SQL, Python and Excel inside six group cards.
  It also added descriptors that are not in PROFILE: "Primary instruments", "RDBMS", "Structured
  relational store", "Tabular modelling", "Decision & delivery habits", plus `[2] / [1] / [4] / [5]`
  counts.
- B built an asymmetric spec sheet: a left core stack and a right rail of groups 01, 02, 03, 05 and 06,
  which silently drops 04 to the left column. Its plates added "TABLES → JOIN / CTE → AGGREGATE VIEW",
  "EVENT / FLOW / OUT" and an unlabelled "spreadsheet lattice"; none of those are profile facts.
- The method line itself is safe: PROFILE already describes "turning raw data into business insights".

### Owner-supplied composition and what the build took

The pasted markup is a third composition, not a saved candidate: a header card with a pill label and two
quick-inventory tiles, an interactive "Method Pipeline" with a stage inspector, category filter tabs, a
three-card analyst-core bento with micro-diagrams and "How I use it" accordions, six group cards and an
inventory-note footer. The build follows its structure with these corrections:

- Adopted: the shared ruled opener used by the other About sections, the two summary tiles, the four-stage
  method strip, the filter row, the three-card analyst-core bento with captioned plate figures, the six
  group cards (ruled rows for the data groups, chips for Tools and Soft skills) and the closing note.
- Adopted the interaction that does real work: the filter narrows the listed groups, exposes
  `aria-pressed` on five buttons and announces "Showing N of 6 skill groups" through a `role="status"`
  line. The analyst core stays visible for "All skills" and "Analyst core" only.
- Rejected the stage inspector, the "How I use it" accordions, the "Quality Gate" and "Output Artifact"
  micro-cards and the per-stage tool lists. Their copy ("Structuring multi-table joins, CTEs, and window
  aggregations in PostgreSQL", "Deduplicate & normalize", "Executive Summary", tool-to-stage sets) is
  not in PROFILE and would invent practice (rank 2). The static method strip keeps the shape without the
  claims.
- Rejected the `Core / 3 Instruments` tile wording, the Material Symbols icons, the CDN Tailwind runtime,
  the raw Material blues (`#3b82f6`, `#f8f9fa`), the 24px radii and the lifted shadows. The tiles now read
  "Core instruments 03" and "Skill groups 06", which are counts of the listed items, not proficiency.
- Every group note under a card is a short paraphrase of the group's published contents ("Scripts that
  remove repeated manual work" beside the published Python detail "scripting, automation, file
  handling"); no note adds a tool, employer, project or outcome.
- The three plates are illustrations, captioned `Fig. 01 / Query path`, `Fig. 02 / File pipeline` and
  `Fig. 03 / Sheet lattice`, each marked "Illustrative". They carry no numbers.

### State

`src/components/about/skills-matrix.tsx` is the built section, between the Experience dossier and
Education. `npx tsc --noEmit`, `npm run lint` and `npm run build` pass. The built `/about` HTML carries
one `h1`, the opener `h2`, nine `h3` cards (three core, six groups), all 18 published items and no
invented descriptor.

The section was screenshotted in both themes at 375, 768 and 1280 (`build-*.png` beside the references)
with no horizontal overflow at 320, 375, 768 or 1280. The grid runs one column at 375, two at 768 and
three at 1280, with equal left and right edges at every width; the opener label starts at 20/32/88px and
the heading at column 5. Filter buttons are 44px tall at every width. Contrast was measured against
composited backgrounds: the lowest light-theme pair is the active plate node at 5.03:1, every other
sampled label is 5.89:1 or higher, and the lowest dark-theme pair is 7.68:1. The focus ring is visible on
the filter buttons in both themes.

The filter drops the view from nine cards to three (Analyst core), three (Data & code), two (Automation &
tools) or one (Soft skills) and flips all five `aria-pressed` states; with JavaScript off the server HTML
still shows three core cards, six group cards and all 18 items. Reduced motion removes the hover lift.

## 2026-12-10 - About part 01, Experience, second owner-supplied screen (authored, not generated)

The owner pasted another Experience composition as raw HTML in chat and asked for it to be
implemented. No Stitch generation was made for this revision, so it has **no screen resource**;
none is claimed here. It supersedes the "no disclosure panels" state recorded in the 2026-12-09
Experience entry.

### What the screen proposed

A 7/5 opener with a pill label, a four-tile quick-stats strip (`2 Roles`, `Junior Analyst`,
`AI Data & QA`, `Open to Relocate`), a tablist filter with per-role counts, two role cards with
click-to-highlight detail rows, toggleable skill-tag buttons and a "View Role Details & Tools"
disclosure, in a Geist/cobalt Material palette. No figure plates.

### What the build took

- Adopted the three role facts as tiles: `Roles 02`, `Current Junior Analyst`, `Focus AI data
  quality`. The Focus value restates the published AI annotation and quality work, in the same
  wording the cover already uses.
- Adopted the result counts in the filter (`All roles 2`, `Current 1`, `Past 1`), hidden from the
  accessible name; the `role="status"` line still announces "Showing N of 2 roles".
- Adopted the highlight chips as static list items, not buttons: "Egocentric image & video",
  "NLP text annotation", "QA & consistency"; "30–100+ calls a day", "Voice & email support",
  "Active listening". Each is a paraphrase of a published bullet; the range is the only number.
- Adopted the disclosure, but as a native `<details>` labelled "Role details" that opens the
  existing figure plate (duty rail + daily targets / service lines + call range). It keeps the
  cards compact at rest (553px at 1280, 703px open) and shows the diagram rather than repeating
  the bullets in text. The summary is 44px and the chevron rotates on open.
- Kept the shared ruled opener, the blue/brass role accents, the filter with `aria-pressed`, the
  two-card grid and the closing "Full experience" link.

### What was rejected, and why

- The fourth tile, `Status / Open to Relocate`: the cover already states relocation twice (header
  and stats row), so a third mention adds nothing. It is true, just redundant.
- The `View Role Details & Tools` label and its text panel ("Core Workflows", "Key Focus", "Work
  Mode", "Service Lines", "Channels", "Core Strengths"): no tools are listed anywhere in PROFILE,
  so the label promised something the panel did not contain, and the rows restated the bullets.
- The click-to-highlight detail rows and the toggling skill tags: they changed only their own
  colour, which is fake interactivity. The rows are plain list items and the tags are static.
- The `role="tablist"` filter: these buttons filter a list, they do not switch tab panels, so the
  existing `role="group"` + `aria-pressed` stays.
- Geist, Material Symbols, the CDN Tailwind runtime, the cobalt palette and the h1/h2 role titles:
  rebuilt with the site's type scale, tokens, `lucide-react` and an h2/h3 hierarchy. The 7/5 opener
  and the pill label were replaced by the shared `AboutSectionHeader`, so Experience still reads
  like Skills and Education.

### State

`src/components/about/experience-dossier.tsx` now carries the three-fact strip, the counted filter,
the static chips and the native details disclosure around the existing figure plates.
`npx tsc --noEmit`, `npm run lint` and `npm run build` pass; the built HTML still has one `h1`,
one section `h2`, two role `h3`s, six published bullets, six chips and both plates.

Screenshotted in both themes at 320, 375, 768 and 1280 (`build-exp-*.png` in
`docs/stitch-review/2026-12-09-about-experience/`) with no horizontal overflow at 320. The fact strip
is three stacked tiles below `sm` and one 361px row at 1280; the cards are 553px at rest and 703px open
at 1280, stacking at 768, 375 and 320. Below `sm` the filter becomes a full-width three-column
segmented control, which fits its 280px track at 320 without clipping; the `All roles` label shortens
to `All` below 360px. The filter still drops the view from two cards to one, flips all three
`aria-pressed` states and announces the result. With JavaScript off both cards, six bullets, six chips
and both plates are in the HTML, and the native disclosure still opens. The summary opens with click or
Enter and is focus-visible; under reduced motion the chevron skips its transition and shows the open
state immediately. Contrast on composited backgrounds: 6.63:1 for the fact labels (7.93:1 dark), 6.02:1
for the inactive filter labels and counts (7.75:1 dark), 16.67:1 for chips.

## 2026-12-10 - About cover, owner-supplied GitHub card revision

The owner pasted another cover composition as raw HTML in chat and asked for it to be implemented. No
Stitch generation was made, so it has **no screen resource**; none is claimed. This revision changes
only the cover's right-hand card and accent treatment; the rest of the cover and the four parts below
are unchanged.

### What the screen proposed

A masthead, a serif/sans headline with a cobalt marker, a cobalt call to action, and a right-hand
bento card headed "GitHub & Technical Skills" with an "Active repo" pill, a "Commit & QA cadence"
heatmap, per-cell tooltips with invented counts ("2 QA checks", "19 annotations", "14 Python runs")
and three skill groups including Power BI. Geist, Material Symbols and the Tailwind CDN runtime.

### What the build took

- Kept the existing cover structure, masthead, stats row, call to action and 01-04 nav.
- Adopted the GitHub-card header, the "Commit & QA cadence" label, the 14x3 strip, the Less/More
  legend, the rounded skill pills and a blue-only cadence ramp.
- Replaced "Active repo" with a real "Public profile" link to `github.com/koushik-exe` (44px target,
  focus ring, external-link icon).
- Kept the published toolkit: SQL, PostgreSQL, Advanced Excel and Google Sheets; Python (FileFlow),
  n8n workflows and Ollama; egocentric image, video and NLP annotation. No Power BI, because
  `PROFILE.md` does not list it.
- Labelled the strip "Illustrative" and "Sample pattern · not GitHub activity". No per-cell tooltips
  and no counts, because those were invented (rank 2).
- Rebuilt the cobalt marker, call to action and `KC` badge with `--link` (the site's signal blue) so
  both themes follow; kept Source Serif 4, Inter and JetBrains Mono instead of Geist; used lucide
  `CodeXml` instead of Material Symbols; no CDN and no new dependency.

### State

`src/components/about/about-hero.tsx` is the revised cover. `src/app/globals.css` gains
`.cobalt-marker` and a cooler `about-wash`, and drops the unused ochre marker and `--marker-fill`
tokens. `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.

Checked at 320, 375, 768 and 1280 in both themes: no horizontal overflow, one `h1`, one card `h2`, 42
cadence cells, the GitHub link resolves to the published profile, and the marker text clears 4.76:1
light / 6.41:1 dark on its bar (large text). Screenshots are in
`docs/stitch-review/2026-12-10-about-cover-github/cover-*.png`.

## 2026-12-10 - About part 03, Education and languages (Aura Skill, one run)

One `generate_screen_from_text` call, desktop, with the owner's Aura Skill design system applied.
This is a design review: nothing was implemented, `src/` is untouched, and the owner chooses the
candidate.

| Field          | Value                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------- |
| Project        | `projects/6283382241486641099` - "Koushik Portfolio - About Part 03: Education"              |
| Design system  | `assets/5343607000916893883` ("Aura Skill")                                                  |
| Model / device | `GEMINI_3_8_FLASH`, `DESKTOP`                                                                |
| Screen         | `projects/6283382241486641099/screens/1c3d31d766354f219102c91afa3387c9`                      |
| Title          | "About Page — Part 03: Education and Languages"                                              |
| Render         | 2560x2048 saved PNG                                                                          |
| Attached       | auto-attached on generation; `npm run stitch:attach` reported "already on the canvas", 2 instances, no write |
| Verified       | `list_screens` lists the screen and `get_project.screenInstances` contains it at 1280x1024   |
| Saved as       | `docs/stitch-review/2026-12-10-about-education/education-aura-a.png` / `.html`               |

### Prompt (verbatim)

```text
MASSIVE BRIEF — ABOUT PAGE, PART 03: EDUCATION AND LANGUAGES

You are designing ONE section of a personal portfolio for Koushik C, an entry-level data analyst in Karur, Tamil Nadu, India, targeting Data Analyst, Business Analyst and MIS Analyst roles. The audience is recruiters and hiring managers who skim. This is a design-review exploration: the strongest interpretation of this section, not a restyled list.

=== DESIGN SYSTEM: AURA SKILL (MANDATORY) ===
Use the Aura Skill design system that is attached to this project. It is the visual authority for this exploration. Carry its grammar:
- Warm off-white canvas #FCF9F8; pure white #FFFFFF and surface-container #F0EDEC panels; ink #1C1B1B; secondary ink #434655; outline #C4C5D8; 1px hairlines.
- 12-column fluid grid, 1280px max container, 24px gutters, generous outer margins, strict 4px baseline.
- 12px card radius, flat resting surfaces, no gradients, no glassmorphism, no heavy shadow. One cobalt accent (#0034B5 deep / #1A4BE0 active) may do the work; teal #016874 and emerald #166534 exist for quiet status only.
- Geist typographic hierarchy: display 40–56px at weight 400 with tight tracking (-0.025em to -0.035em), card titles 18px/600, body 14–16px, labels 11–13px, mono only for numerals and technical metadata. Calm, editorial, scannable.
- 44px minimum touch target for anything interactive; visible focus ring in cobalt.

=== WHERE THIS SECTION SITS ===
Part 03 of four on the About page. Above it is Part 02 Skills, an approved working-toolkit spec sheet: shared ruled opener, a filter row, an analyst-core anchor and captioned figure plates. Above that is Part 01 Experience: two roles as a ruled dossier with blue and brass figure plates. Above everything is the approved cover: warm paper, navy serif headline with an ochre marker, a technical-skills card and a numbered 01–04 index. Below this section: 04 Selected work. Your section must read as the next spread of the same printed record, not a new template. Do not repeat the cover, the index, the role facts or the skills inventory.

=== THE SECTION'S JOB ===
Answer two questions in ten seconds: what did he study, and can he communicate? Show the academic spine behind the analyst work — MBA in Business Analytics, then BBA, then the practical HDCA diploma — with institutions, years and the exact published results, and set the two language levels beside it. This is a record, not a scoreboard. It must feel precise, annotated and well-kept, calm enough to read on a laptop in a bright office or a phone between calls.

=== EXACT COPY (verbatim, nothing else may appear as fact) ===
Label: "03 / Education"
Heading: "Education and languages"
Intro: "The academic record behind the analyst work, and the language levels exactly as the profile states them."

Entry 1
Qualification: "MBA, Business Analytics"
Institution: "Rathinam Global University, Coimbatore"
Years: "2023–2025"
Result: "CGPA 7.64"

Entry 2
Qualification: "BBA"
Institution: "Valluvar College of Science and Management, Karur"
Years: "2020–2023"
Result: "69.6%"

Entry 3
Qualification: "Honor Diploma in Computer Application (HDCA)"
Institution: "Computer Software College"
Years: "2021"
Result: "Advanced Excel, SQL and MS Office"

Languages
"English" — "Professional working"
"Tamil" — "Native"

Footer note: "Levels as stated in the profile. No proficiency score is invented."

=== WHAT IS TRUE ===
Only the copy above. There is no other degree, university, certification, award, class rank, honours list, scholarship, thesis, course list, credit count, duration in years, language test score or CEFR level. Do not add a "/10" or "/4" to the CGPA and do not invent a scale; show "CGPA 7.64" exactly. "Advanced Excel, SQL and MS Office" is the published content of the HDCA, not a second qualification. No university logos, crests, seals, campus photography or stock graduation photos. Abstract rules, brackets, dots, ticks and type-only plates are welcome; anything that could read as measured data must be captioned "Illustrative" and carry no numbers.

=== COMPOSITION ===
Open with the page's ruled opener: "03 / Education" in the left margin, the heading beginning at column 5, the intro beneath. Then design the record itself. A record can look like many things: a ruled transcript, a dated index, an annotated dossier, a three-tier stack where the MBA is the obvious foundation, a two-pane sheet with the qualifications on the left and the languages as a quiet side register, a numbered ledger with exact alignment. Make the MBA read as the spine — business analytics is why the analyst work makes sense — and let the HDCA read as a practical diploma beside it, not a third degree. Dates must scan in mono tabular figures. The results are exact values, not progress bars.

One continuous composition with equal left and right edges, ending on a full-width rule and the quiet footer note. A three-identical-card grid or three equal rows is the baseline to beat, not the target. Keep the density calm: tall enough to breathe, never padded with empty gutter.

=== WHAT TO AVOID ===
No progress bars, gauges, rings, percentages for the languages, star ratings, CEFR levels, flags, maps, origin labels or proficiency chips. No invented GPA scale or class rank. No fake transcript rows, fake course lists, fake honours. No duplicate 01–04 index. No fake interactivity: no tabs, pills or filters that change nothing. No emoji, lorem ipsum, purple gradients, glassmorphism, dark neon. No oversized decorative numbers that compete with the record.

=== MOTION INTENT ===
Design the resting state with at most one quiet cue: a rule drawing once, or a value settling a few pixels. No loops, no parallax, no scroll-jacking. Reduced motion shows the final state immediately.

=== ACCESSIBILITY ===
WCAG 2.2 AA: body text 4.5:1, large text and focus 3:1, 44px targets, visible focus rings, all text in the HTML and readable with scripts off, no layout shift.

=== RESPONSIVE INTENT ===
Design for 1280 first.
- 1280: opener label in the left margin, heading at column 5; the record uses the full 12 columns; languages can sit beside the record as a quiet register.
- 768: one column, opener label above the heading, 24px gutters; record rows stack and stay scannable.
- 375: one column, 16px gutters, dates above the qualification, body 15px minimum, labels never below 11px, no horizontal overflow at 320; the result aligns to the same left edge as the qualification.
The mock is a flat still: responsiveness is described, not delegated.

=== DELIVERABLE ===
One desktop screen, 1280px wide, light Aura theme, showing only the About page's section 03 — opener, academic record, languages and footer note. It can be tall; it is one section, not a full page. Render real copy, never lorem ipsum.
```

### What the mock did

- Aura Skill palette and grid held: off-white canvas, white and surface-container panels, hairline rules, one
  cobalt left bar on the MBA row and cobalt for the CGPA value. Geist throughout, labels in Geist/JetBrains
  Mono, tabular dates.
- The opener follows the plan: "03 / Education" in the left margin, the heading at column 5 with the intro
  under it. The academic record runs columns 1-8 as three entries; languages sit as a side register in
  columns 9-12; a full-width rule and the footer note close the section.
- All facts appear exactly as listed, with no invented degree, scale, course list, score or language level.
  "CGPA 7.64" and "69.6%" are read-outs, not bars. The HDCA's "Advanced Excel, SQL and MS Office" sits under
  a hairline inside its panel.
- The record uses three different treatments: the MBA in a raised white card with a cobalt left bar, the BBA as
  a plain ruled row, the HDCA in a surface-container card. The MBA reads as the spine by weight and accent.

### Review notes

- The languages panel is `h-full`, so on a 2048px canvas it stretches to the bottom of the record and leaves a
  large empty block under "Tamil". A shorter register or a second small block would use that space.
- The BBA row has no container while the MBA and HDCA do, so the left and right edges of the record are not
  consistent across the three rows at 1280.
- The section uses Geist and cobalt, so it is an Aura reinterpretation, not the About page's Source Serif 4 /
  navy / ochre printed record. The heading also arrives as an `h1` in the mock; the built page must keep one
  `h1` per page and make this an `h2`.
- Bottom third of the render is empty canvas, not section padding.

### State

Adopted 2026-12-10 with the owner's instruction "implement these design in the about page". The build keeps
the bento structure (MBA spine card, BBA and HDCA half cards, languages register, footer note) and the cobalt
accent, and drops everything in the mock that was not in `PROFILE.md`:

| Mock element                                             | Build decision                                                                                     |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Bento grid, cobalt left bar on MBA, read-out chips        | Kept, rebuilt in the site's own tokens (`link`, `success`, `card`, `border`) and serif heading      |
| Filter pills (All / Degrees / Certifications), view switch | Rejected: they only reshuffle three static rows, and the section brief bans controls that change nothing |
| Accordions with "Focus Areas", "Academic Format", "Location" | Rejected: the panel text ("Quantitative Modeling, Decision Science", "Full-time Postgraduate Program") is invented, rank 2 |
| Language proficiency segments (4/5 and 5/5)               | Rejected: invented scores, and they contradict the section's own footer note, rank 2                |
| Copy-to-clipboard buttons and toast                       | Rejected: convenience chrome the section does not need; adds a client island and a 24px target      |
| `CGPA 7.64` with a 76.4% completion bar                    | Rejected: the profile publishes no scale, so the build prints "CGPA 7.64" with no bar               |
| `h1` heading, Geist type, Material Symbols                | Rebuilt as `h2` in the page's `font-heading`, icons from lucide-react                              |

Gates run on the build: `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass; section screenshots at
375/768/1280 in both themes sit in `docs/stitch-review/2026-12-10-about-education/build-*.png`; measured text
contrast 5.58-17.14:1 light and 7.64-16.89:1 dark, no horizontal overflow, one `h1` and one `h2` on the page.


---

## 2026-12-14 — Blog index, empty-state review (generated, auto-attached)

The blog page has zero published posts. This round designs the empty index honestly and defines
the register that will hold real rows later. This is a **design review**: `src/` is untouched, no
winner is chosen, and the owner picks a file.

| Field | Value |
| --- | --- |
| Project | `projects/9757286514949987213` — "Koushik Portfolio — Toolkit Concept" |
| Design system | `assets/d14cc6f7f3f546e4a8d924a23d7aa1cb` — "Editorial Swiss Ledger" |
| Model / device | `GEMINI_3_8_FLASH`, `DESKTOP` for all five |
| 01 Working Register | `projects/9757286514949987213/screens/6dcb376b8b9649838a303e2801f22481` — "Blog — Working Register", 2560×2048 |
| 02 Open Notebook Spread | `projects/9757286514949987213/screens/c0bc3df2bcc944edafeaa40fe8c8f4fc` — "Blog — Open Notebook Spread", 2560×2048 |
| 03 Ink Masthead Broadside | `projects/9757286514949987213/screens/ab50d2de202042aca0521a15bae866b3` — "Blog — Ink Masthead Broadside", 2560×2206 |
| 04 Index Card Catalogue | `projects/9757286514949987213/screens/6f6191145ce84c54977a97477e0ecc29` — "Blog — Index Card Catalogue", 2560×2048 |
| 05 Field Log Instrument | `projects/9757286514949987213/screens/68e5bea48e374124a1e0163db289e353` — "Blog — Field Log Instrument", 2560×2598 |
| Attached | auto-attached on generation; `get_project` holds five blog instances at 1280 wide |
| Verified | `list_screens` lists 50 screens and all five resources; `get_project` holds 53 instances including these five |
| Review PNGs | `C:\Users\Koushik\Desktop\blog-review-r1\` |
| Owner review | 2026-12-14 — chose `03-ink-masthead-broadside.png` ("Ink Masthead Broadside") |

### Prompt construction

Every call was one string made of two parts: the common body below, immediately followed by that
direction's paragraph. No other text was added or removed. The calls carried the project's existing
"Editorial Swiss Ledger" design system.

### Common body (verbatim, all five)

```text
Design a world-class Blog index page for the personal portfolio of Koushik C, a data analyst. This is design review round 1. The page is completely empty right now: zero posts are published. The design must look intentional, finished and premium on an empty page, without inventing a single post.

WHO IT IS FOR. Koushik C, Junior Analyst at ObjectWays, Karur. MBA in Business Analytics. Skills SQL, Excel, Python. Audience: recruiters and hiring managers looking at entry-level Data Analyst, Business Analyst and MIS Analyst roles. The site is a working paper, not a startup landing page.

THE JOB. In five seconds a visitor must understand: this is Koushik's working notebook on SQL, Excel, Python and data analysis; nothing is published yet; here is where the writing will live; here is where to go now. It must feel like the index page of a well-kept analyst's notebook, not a broken template or a placeholder screen.

PAGE SURFACE. The site background is an atmospheric warm paper field: base #f4f0e6, pale signal-blue bands #e3eaf5 at the sides, a warm ivory centre #fbf8f1, fine paper grain and a very slow drift. The page must sit on this field. Do not design one big white card pasted on the page; use hairlines, ruled bands, paper-on-paper layers and the page itself.

EXACT CONTENT. Use only this. Do not invent facts, post titles, dates, reading times, authors, tags, counts, subscribers, metrics, testimonials or extra paragraphs.
- Page label: "Blog"
- Page heading: "Blog"
- Intro: "Notes on SQL, Excel, Python and data analysis."
- Empty state: "No posts published yet. The first write-up will appear here."
- Topics (from the intro and the published skills): SQL, Excel, Python, data analysis
- Navigation links that are real on this site: Projects, Contact
- A true counter is allowed: 00 entries
Micro-labels may only restate these words. Safe examples: "INDEX", "ENTRY", "DATE", "READ", "TAGS", "AWAITING FIRST ENTRY", "TOPICS", "FIELD NOTES", "00 ENTRIES", "01 / BLOG".

HONESTY GATE. There are zero posts. Never render a row, card, headline or date that looks like a real published post. If the layout needs to show the shape of a future post, show empty ruled fields with field labels only (TITLE, DATE, READ, TAGS) and the honest empty-state line. No fake article title, no invented date, no "5 min read", no fake tag words, no fake thumbnails, no avatars, no subscriber numbers, no fake charts.

STRUCTURE TO SOLVE. A masthead with the label, the large serif heading, the intro and an honest 00-entries counter. A register or index that is visibly empty now and will hold real post rows later. A topics ledger for SQL, Excel, Python and data analysis. A designed empty state that is the focal object of the page. One closing exit row with Projects and Contact. You may add a quiet "what will be published" line using only the four topics.

VISUAL LANGUAGE. Ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; brass #a16207; teal #0e7490; graphite #565a63; hairlines #e2e0d8; card white #ffffff used sparingly; light text on navy #fbf8f1. Source Serif 4 for the heading and any figures; Inter for body and links; JetBrains Mono for eyebrows, counters, column heads, annotations and dates. 8px spacing grid, 8 to 18px radii, hairline rules, generous whitespace, quiet density. It must feel like the same family as the portfolio's "The Analyst Stack" and "At a glance" sections: warm paper, editorial Swiss ledger, no heavy shadows, no glassmorphism, no neon, no generic SaaS dashboard chrome.

DETAIL LAYER. Choose at least ten and compose them with restraint, so the page feels engineered and alive rather than busy: a faint 12-column or baseline grid visible only at the edges; registration marks and crop marks; ruler ticks; a vertical spine label; a section index "01 / BLOG"; tabular figures; small caps and mono annotations; one small stamp or seal; paper grain; a very soft top light; one layered frame or inset hairline frame; crosshairs at rule intersections; dotted leader lines; a perforated or ticket edge; a thin accent bracket framing the register; one small delicate diagram of an empty register or ruled page; hover cues visible in the resting state (corner brackets, accent underline, a lifted index).

RESPONSIVE INTENT. Design the 1280 desktop page first, as a flat still. At 768 the masthead stacks above the register and the topics become two columns. At 375 it is one column with a 20px gutter, compact ruled rows, and no horizontal overflow at 320. The mock is a flat still; responsiveness is described, not delegated.

MOTION INTENT (the build will handle it; show the resting state). The masthead fades and rises 8px once; the rules draw; register rows stagger; the stamp presses once; hover tints a row and slides its index. Reduced motion shows the final state immediately.

NON-NEGOTIABLES. Honest empty state, zero invented posts, exact copy only. No big white card page. No fake article content. No generic dashboard chrome. No invented counts beyond the true 00 entries. One strong focal point. Extremely readable and credible for an entry-level analyst. It must feel like a page of the site itself, not a template.

FULL CREATIVE FREEDOM. Reinterpret the composition, type scale, layering, register and micro-detail. Surprise me with your strongest, most crafted concept. Every detail must earn its place.
```

### Directions (verbatim)

#### 01 Working Register

```text
DIRECTION: WORKING REGISTER. Treat the whole page as an analyst's working ledger printed directly on the paper field. A large serif "Blog" masthead sits left with the mono label, the intro and a true "00 entries" counter at the right of a ruled header band. Beneath it, a full-width register with clear column heads (INDEX, DATE, ENTRY, READ, TAGS) and four or five empty ruled rows, each row a thin hairline with dotted leaders, tiny field labels and no fake content. The first empty row carries the designed empty state as a stamped note: "No posts published yet. The first write-up will appear here." A narrow side index lists SQL, Excel, Python and data analysis as ruled topics with small mono counts of zero. The page closes on a ruled exit row with Projects and Contact and a quiet line about the topics. No cards, no white panels: rules, space and the paper field only. A vertical spine label, registration crosses and a small seal complete it.
```

#### 02 Open Notebook Spread

```text
DIRECTION: OPEN NOTEBOOK SPREAD. Build the page as a two-page working notebook opened on the paper field, with a visible stitched spine, a slight centre fold and two soft cut-paper page layers in warm ivory and pale paper tones (no bright white card). The left page is the log's title page: the mono label, a large serif "Blog", the intro, a ruled "Topics" list (SQL, Excel, Python, data analysis), and a small "00 entries" stamp at the foot. The right page is the empty register: ruled entry lines, a column head row, and the honest empty-state line written as a real notebook entry across the first rule, with the date field left blank and a dotted leader to "AWAITING FIRST ENTRY". Page numbers, a margin rule, a pencil-thin accent underline and a tiny index tab on the outer edge add craft. The exit row sits below the spread on the page field with Projects and Contact.
```

#### 03 Ink Masthead Broadside

```text
DIRECTION: INK MASTHEAD BROADSIDE. Open the page with one solid navy ink masthead band (#13213c) across the full width, sharp-edged and matte, not a card: a mono eyebrow "01 / BLOG" and a true "00 ENTRIES" at the far right, a very large Source Serif 4 "Blog" in light type, the intro line in light Inter, and one light hairline under the masthead. Below, on the warm paper field, build a broadsheet ledger: a four-column topic index (SQL, Excel, Python, data analysis), then a wide empty register with column heads and ruled empty rows, and the honest empty-state line set as a stamped notice pinned to the first row with a thin bracket. Add a narrow vertical margin column with tick marks and small annotations, register crosses, a quiet seal, and one very soft top light. Close with a ruled exit row for Projects and Contact. The ink band is a masthead device only, never a full-page dark panel.
```

#### 04 Index Card Catalogue

```text
DIRECTION: INDEX CARD CATALOGUE. Design the empty blog as a physical card catalogue on the paper field. The left half is the catalogue header: mono label, a large serif "Blog", the intro, a true "00 entries" counter and a small ruled topic index (SQL, Excel, Python, data analysis) like drawer labels. The right half is the open drawer: four divider tabs labelled SQL, Excel, Python and DATA, slightly staggered and cut from warm paper, with one blank ruled index card standing in front. That blank card is the empty state: ruled lines, a brass label holder with "AWAITING FIRST ENTRY", the honest line "No posts published yet. The first write-up will appear here.", and empty field labels DATE / READ / TAGS with dotted leaders. A fine drawer shadow, deckled paper edges, a catalogue stamp and one registration cross add depth; nothing is a white card pasted on the page. The exit row with Projects and Contact sits beneath, on the field.
```

#### 05 Field Log Instrument

```text
DIRECTION: FIELD LOG INSTRUMENT. Design the page as a technical field log on the paper field. A masthead band carries the mono label "01 / BLOG", a large serif "Blog", the intro, and a prominent true "00" with "ENTRIES" beneath it as an instrument readout. The body is a vertical log rail down the left with five or six empty entry nodes: each node is a small hollow circle on a hairline, with an empty ruled line for a future title and field labels DATE / READ / TAGS, no fake content. The first node carries the honest empty-state line inside a small bracketed notice, and the rail ends in a quiet terminal mark. A right-hand legend lists the four topics with tiny instrument glyphs and zero counts. Add ruler ticks, dimension lines, registration marks, a faint baseline grid, a specimen stamp and tabular figures. The exit row for Projects and Contact is a ruled instrument footer. Keep the page airy and precise, never a dashboard.
```

### What each mock did

- **01 Working Register.** The strongest fit for the empty blog: a ruled working ledger on the
  paper field, column heads INDEX / DATE / ENTRY / READ / TAGS, one stamped
  "AWAITING FIRST ENTRY" note carrying the honest empty line, four empty specimen rows, a true
  "00 entries" register count, a four-row topics index (SQL, Excel, Python, data analysis) and a
  ruled exit row. Spine label, ruler ticks and registration crosses. No card surfaces at all.
- **02 Open Notebook Spread.** A two-page notebook with a stitched spine and a slight fold. Left
  page: label, serif "Blog", intro, topics with 01–04 indices and a "00 entries" stamp. Right page:
  the empty register with empty field labels and dotted leaders. Page numbers and a cover tab.
- **03 Ink Masthead Broadside.** A navy ink masthead band carries "01 / BLOG", the large light
  serif "Blog", the intro and "00 ENTRIES"; below it a paper broadsheet with a four-column topic
  index, an empty register and a "00 ENTRIES" seal. Closest to the approved "At a glance" ink plate
  while staying a page header, not a full-page dark panel.
- **04 Index Card Catalogue.** A physical catalogue: header and topics on the left, four divider
  tabs (SQL / Excel / Python / DATA) and one blank ruled index card standing in the open drawer.
  The card is the empty state, with a brass "AWAITING FIRST ENTRY" holder and DATE / READ / TAGS
  field lines. The only candidate built around a card object rather than the page field.
- **05 Field Log Instrument.** A more technical specimen: masthead with a "00 ENTRIES" readout and
  a vertical log rail of six empty entry nodes, empty title rules and field labels, a topic legend
  with zero counts and an instrument footer. Longest and airiest of the five.

### Honesty notes for implementation

- Every render states the true count (`00`), because the database has no published posts today. The
  build must compute that number from `getPublishedPosts()`, never hard-code `00`.
- No render invents a post title, date, reading time, tag word, author, subscriber count or chart.
  Future rows show field labels only (`DATE / TITLE / READ / TAGS`), so the register can be wired to
  `PostModel` without redrawing the design.
- Design labels, not facts: `FIELD NOTES · KOUSHIK C`, `STATUS: OPEN`, `04 SUBJECTS`,
  `1280PX GRID`, `STATUS: STANDBY`, `INSTRUMENT EXIT`, `SPECIMEN`, `INDEX CARD // 00`. They may
  be dropped or kept as labels; none is published data.
- Mock chrome is not adopted: "Analyst Portfolio", the nav label "Writing" / "Stack", the footer
  "© 2025 Analyst Portfolio" and "Full inventory / GitHub / Resume". The build uses the real site
  header, the real nav label "Blog", the real footer and `/projects` + `/contact`.
- 02 repeats the intro line in its exit row and 04 shortens "data analysis" to "DATA"; both are
  copy-level fixes, not new facts.
- No new dependency and no Stitch HTML is used. When chosen, the page is rebuilt with the existing
  tokens (`--background`, `--card`, `--border`, `--muted-foreground`, `--link`, `--record-1..4`),
  Source Serif 4 / Inter / JetBrains Mono and the real `PostList` data contract.

### Review

The owner chose **03 Ink Masthead Broadside** on 2026-12-14 and asked for it to be implemented. The
screen resource is `projects/9757286514949987213/screens/ab50d2de202042aca0521a15bae866b3`. The
review PNGs remain in `C:\Users\Koushik\Desktop\blog-review-r1\`. This round does not claim the
other "Blog — Aura Skill" / "Bento Grid" screens that appeared in the project afterwards; they were
not part of these five generations.

### Implementation (2026-12-14)

- Built in `src/app/(public)/blog/page.tsx`, `src/components/blog/post-list.tsx`,
  `src/components/blog/blog-topics.tsx` and `src/components/blog/blog-close.tsx`.
- Adopted: the full-width masthead band with the mono `01 / BLOG` label, the true entry count, the
  large light serif heading and the intro; the paper-field broadsheet with the four-subject topic
  index; the five-column register (`ENTRY / TITLE / DATE / READ / TAGS`) with the blue-bracket
  `AWAITING FIRST ENTRY` note, the dashed count seal and three empty specimen rows; the ruled
  `CONTINUE` row with Projects and Contact; the margin rail with registration crosses, ruler ticks
  and the `FIELD NOTES // 01` / `REG. 01` labels.
- Not adopted: the mock's "Analyst Portfolio" masthead, the "Writing" / "Stack" nav labels, the
  "© 2025 Analyst Portfolio" footer and "Full inventory / GitHub / Resume". The build uses the real
  site header, the real `Blog` nav label, the real footer, `/projects` and `/contact`.
- Honesty: the masthead count is `String(posts.length).padStart(2, "0")` from
  `getPublishedPosts()`; the register count and the seal use the same number. The empty state
  renders only when `posts.length === 0`. When posts exist the same register renders their real
  title, date, reading time, description and tags from `PostModel`, so no title, date, read time,
  tag, author or metric is hard-coded. The four topics come from the published skills and the
  fixed intro.
- Tokens/type: `--primary` / `--primary-foreground` for the masthead, so it inverts exactly like the
  closing contact band (navy on paper in light, paper on night in dark); `--foreground`,
  `--muted-foreground`, `--border`, `--link`, `--record-1` and `--record-2` below; Source Serif 4 /
  Inter / JetBrains Mono. No new dependency, no Stitch HTML, no shadcn change.
- Revision (2026-12-14, owner feedback): after the first build the owner found the solid masthead
  too tall and too heavy, asked for the home page contact pattern — dark surface in light mode and
  a light surface in dark mode — and then said the band must not run edge to edge. The masthead is
  now an inset `rounded-2xl` block on `bg-primary text-primary-foreground`, inside the same
  `max-w-content` container as the closing contact band, with opacity steps for the label and
  intro. At 1280 it sits 88px in from each edge (the body's own gutter) and is 225px tall; the
  heading is 64px at 1280.
- Responsive: 1280 uses the rail and the five register columns; 768 moves the topics to two
  columns and the register to entry + title with a meta line; 375 is one column with a 20px gutter,
  a hidden rail and seal, and no horizontal overflow at 320. The masthead is full-bleed at every
  width.
- Accessibility/motion: one `h1`, `h2` for Topics and Index, real links with visible focus rings,
  decorative rail/rows/seal marked `aria-hidden`, content server-rendered, `Reveal` on the body
  only (the page header stays instant), and reduced motion shows the final state. axe-core 4.12.1
  reports 0 WCAG 2.0/2.1 A/AA violations in both themes.
- Gates: `npx tsc --noEmit`, `npm run lint` and `npm run build` pass. Screenshots at 375 / 768 /
  1280 in light and dark, plus a reduced-motion pass, are in
  `C:\Users\Koushik\AppData\Local\Temp\opencode\blog-build-r1\` (temporary; not committed).

---

## 2026-12-15 - Experience page, owner-supplied Work Experience screen (authored, not generated)

The owner pasted a complete Stitch export (Tailwind CDN HTML, Material palette, Geist, Material
Symbols) in chat and asked for the `/experience` page to be rebuilt to it. No Stitch call was made
for this revision, so there is **no prompt and no screen resource**; none is claimed here. It
supersedes the 2026-12-10 `/experience` layering but keeps its privacy and honesty decisions.

### What the screen proposed

A cover card with an availability pill, "Work Experience" headline, summary, resume and contact
actions; a filter + summary-metrics bar; a current-role card with a four-step pipeline, three
bento duty cards and three disclosures; a previous-role card with a service-line explorer
(Postpaid / Prepaid / DTH / Wi-Fi) and three disclosures; page-level anchor nav and footer.

### What the build took

- Adopted the whole composition: cover card, filter/metrics bar, two role cards, four-step
  pipeline, three bento duty cards, role disclosures and the explorer. Same radius, hairline,
  tinted final step and dense 11-13px supporting copy as the screen.
- Adopted the page's sans hierarchy (headings `font-semibold tracking-tight`) through a local
  `ExperienceSectionOpener`, so cover, roles, education and skills share one scale. The rest of
  the site keeps its Source Serif openers.
- Rebuilt with this project's tokens: `bg-card`, `border-border`, `bg-muted/40`, `bg-accent`,
  `text-link`, `--record-3` for the availability dot and check marks. Both themes follow; the
  screen is light-only. The mock's cobalt `#1a4be0`, `#f8f9fa` surfaces and Material Symbols are
  not imported (lucide-react is the icon set).
- Kept the real actions: contact goes to `/contact`, the resume button only renders when
  `RESUME_URL` is set. There is no modal and no printed address.
- Kept the four-step pipeline as a restatement of the three published ObjectWays duties: data
  scope, annotation standard, quality check, daily target. No accuracy percentage or tool named.
- The service-line explorer keeps its tablist and keyboard support (arrows, Home/End), but the
  tabs are the three published duties ("Calls", "Service lines", "Email to voice"); each panel
  repeats the exact PROFILE.md line, with the 30-100+ range as a From/To pair and the four lines
  as static chips.
- Added a mono `01 / Experience` kicker so the `02 Education` and `03 Toolkit` openers stay
  consistent.

### What was rejected, and why

- The modal with `koushik.c.analytics@example.com` and a "copy email" button: privacy rank 1.
  Contact stays on the validated form.
- The invented per-line copy (international roaming, Xstream Fiber, router configuration,
  technician dispatch), "first-call resolution standards", "inter-annotator agreement",
  "multi-pass audits", "taxonomy rules", "boundary precision" and "high-precision AI pipelines":
  none of these appear in PROFILE.md (honesty rank 2).
- The fake resume alert ("Preparing ... for download"): the resume CTA stays env-gated.
- The "Full-time" badge: PROFILE.md publishes on-site, not a contract type. The badge reads
  "On-site".
- The duplicate sticky header and footer from the export: the site's own header and footer stay.
- Card-level entrance animation, which the owner did not ask for; only the availability signal
  keeps the existing `animate-signal`, and reduced motion renders it static.

### Verification

- `npx tsc --noEmit`, `npm run lint`, `npm run build`: pass.
- 375 / 768 / 1280 light and dark: no horizontal overflow; filter targets 44px; focus ring 3px;
  the hidden role leaves the accessibility tree (`hidden`); no `@` or example email in the
  rendered text.
- Reduced motion: the availability signal's animation duration resolves to 0.00001s (static).
- Screenshots: `docs/stitch-review/2026-12-15-experience/` (`build-{375,768,1280}-{light,dark}.png`,
  `filter-altruist-1280-light.png`, `tabs-and-disclosure-1280-light.png`,
  `reduced-motion-1280-light.png`). Re-runnable via `node scripts/qa/shots-experience.mjs` and
  `node scripts/qa/check-experience.mjs`.

### Revision (2026-12-15, owner feedback)

The owner asked for the screen **as it is**: Education, Skills and the closing CTA are not in the
export, so they were removed from `/experience` and the page now ends after the two role cards.
The three section components and the local opener were deleted; education and skills still live
on `/about`.

The remaining deviation from the first pass was copy, not layout. The step, bento and disclosure
headings now match the screen - "Egocentric frame & NLP input", "Precision annotation", "QA &
consistency audit", "Model-ready output"; "Multimodal annotation", "Quality assurance", "Delivery
& targets"; "Project scope & standards", "QA & accuracy workflow", "Team & collaboration";
"Email-to-voice transition", "High-volume resolution", "Stakeholder & customer communication".
The bodies still restate PROFILE.md and drop the screen's invented detail (multi-pass audits,
inter-annotator agreement, taxonomy rules, first-call resolution, per-line billing/roaming/fiber
claims).

The service-line explorer is back to the screen's four tabs (Postpaid / Prepaid / DTH / Wi-Fi /
Broadband) with the icon, title and "Primary focus" box. Each panel restates the published
sentence for that line instead of the invented per-line billing, roaming, channel-pack and router
copy, and keeps the published 30-100+ call range in the pill.

The `01 / Experience` kicker added in the first pass was removed: the screen has no section label
between the cover and the filter bar.

Re-verified: axe-core 4.12.1 reports no WCAG 2.0/2.1/2.2 A/AA violations at 375 and 1280 in both
themes; no horizontal overflow; 44px filter targets; keyboard tabs; reduced motion static; the
same screenshot set was regenerated in `docs/stitch-review/2026-12-15-experience/`.

---

## 2026-12-16 — Admin posts workspace (compared, no generation)

| Field    | Value                                                                                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project  | `projects/7500363567332011898` — "Koushik Portfolio — Experience Page" (the owner's existing project)                                                         |
| Screen   | `projects/7500363567332011898/screens/73d46a87d1514e4ebd4b0849348a6c04`                                                                                       |
| Title    | Admin Posts — Koushik C (UI/UX Pro Max Studio)                                                                                                                |
| Render   | 2560×2196 `DESKTOP`; screenshot retrieved at 1280×1079                                                                                                        |
| Attached | already attached on the canvas at (1152, 18895), 1280×1024; `list_screens` and `get_project` agree                                                           |
| Model    | none — no generation, screenshot read with `get_screen`                                                                                                       |
| Verified | `get_project` lists the instance; `list_screens` lists the screen; the file download returned a `dataString` envelope, decoded to JPEG                      |
| Used for | the owner's post-build comparison of `/admin/posts`                                                                                                          |

### Prompt

None. The owner supplied the screen and asked for a comparison after the build; no prompt was
sent and no quota was spent.

### What the comparison changed

- The build keeps the screen's composition: header, four KPI cards, toolbar, dot-grid empty state,
  copy and primary CTA.
- The screen's own render dropped the filter pills, the "SQL Case Study" chip and the three
  wireframe tiles inside the preview card. The build renders all of them, so nothing was adopted
  from those gaps.
- "Blog Sync" was renamed "Public blog" and its pill "Ready to publish" became "None live" /
  "Live on /blog" from the real count, because this build has no sync and no queue.
- The build keeps this project's tokens, the platform shortcut label (`Ctrl K` on Windows,
  `⌘K` on macOS) and both themes; the screen is a single light render.

### Screenshots

- `docs/stitch-review/2026-12-16-admin-posts/stitch-admin-posts-1280.jpg`
- `docs/stitch-review/2026-12-16-admin-posts/build-posts-empty-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-posts/build-posts-empty-1280-dark.png`
- `docs/stitch-review/2026-12-16-admin-posts/build-posts-empty-375-dark.png`
- `docs/stitch-review/2026-12-16-admin-posts/build-posts-list-1280-light.png`

---

## 2026-12-16 — Admin posts analytics (compared, no generation)

| Field    | Value                                                                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Project  | `projects/7500363567332011898` — "Koushik Portfolio — Experience Page"                                                                       |
| Screen   | `projects/7500363567332011898/screens/fb87089dbcde4c8b8b59d76bbce81910`                                                                     |
| Title    | Admin Posts — Real-Time Data Analyst Dashboard (Koushik C)                                                                                    |
| Render   | 2560×3020 `DESKTOP`; screenshot retrieved at 1280×1079                                                                                      |
| Attached | instance at (2496, 18895), 1280×1510; `get_project.screenInstances` and `list_screens` agree                                               |
| Model    | none — no generation, the owner supplied the link and the screen was read with `get_screen`                                                 |
| Verified | `get_project` lists the instance, `list_screens` lists the screen, and the screenshot download decoded from its `dataString` envelope      |
| Used for | the owner's comparison of the live analytics panel against the mock                                                                          |

### Prompt

None. The owner pasted the same page as HTML and then linked this rendered screen; no prompt was
sent and no quota was spent.

### What the comparison changed

- **Adopted:** the two-card charts row above a full-width ledger, the axis-label gutter, the
  dashed gridlines, the caption-under-title pattern, the mono figures, the peak pill and the
  compact status badges.
- **Adopted with different content:** the mock's "Engagement by Post & Category" became
  **Views by post**, and "Real-Time Traffic & Throughput" became **Views per day** over 30 days.
  The shape survives; the numbers now come from `PostView` rows.
- **Rejected — no source:** "14,820" total views, "+18.4%", "Peak: 1,420/hr", "Real-time" with its
  pulsing dot, 7D/30D/90D viewed windows, avg read time as a measured value, and the "Engagement %"
  column with its progress bars. Nothing in this project measures sessions per hour or engagement,
  so those would be invented.
- **Rejected — scope:** the mock replaces the post cards with the ledger. The owner chose to keep
  the cards (publish switch, preview, edit, delete) and let the panel sit above them, so the table
  is a five-row "Recent posts" widget rather than the whole list.
- **Renamed:** "Blog Sync" stays "Public blog" with a real `/blog` link, since there is no sync.
- The mock's own header, footer, "© 2025" line and Tailwind CDN config are omitted; the admin
  shell in `src/app/admin/layout.tsx` supplies the chrome.

### Screenshots

- `docs/stitch-review/2026-12-16-admin-posts-live/stitch-admin-posts-live-1280.png`
- `docs/stitch-review/2026-12-16-admin-posts-live/build-analytics-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-posts-live/build-analytics-1280-dark.png`
- `docs/stitch-review/2026-12-16-admin-posts-live/build-analytics-375-dark.png`
- `docs/stitch-review/2026-12-16-admin-posts-live/build-analytics-empty-1280-light.png`

---

## 2026-12-16 - Admin new post studio (implemented, no generation)

| Field    | Value                                                                                          |
| -------- | ---------------------------------------------------------------------------------------------- |
| Project  | `projects/7500363567332011898` - "Koushik Portfolio - Experience Page"                         |
| Screen   | `projects/7500363567332011898/screens/fd1957e1a3ab46f0a9f703bde45e1557`                       |
| Title    | Admin New Post - Koushik C (Interactive MDX Studio)                                            |
| Render   | 2560x3032 `DESKTOP`; screenshot retrieved at 1280                                              |
| Attached | instance at (5184, 18895); `get_project.screenInstances` and `list_screens` agree              |
| Model    | none - the owner supplied the link and asked for the screen to be implemented                  |
| Verified | screen read with `get_screen`, screenshot downloaded and decoded, full HTML saved for analysis |
| Used for | rebuilding `/admin/posts/new` and `/admin/posts/[id]/edit`                                     |

### Prompt

None. The owner linked the screen and asked for it to be implemented as it is; no prompt was sent
and no quota was spent.

### What was adopted

- The whole-page composition: back link, "New post" heading with Cancel/Save at the top right, a
  three-step strip with a required-field meter, and the 8/4 studio grid.
- The identity card: title, `/blog/`-prefixed slug, description with a live character counter and
  progress bar.
- The source card: Write / Split Preview control, `+ DataTable` / `+ BarChart` / `+ LineChart`
  insert pills, word and read-time readout, bordered code editor, side-by-side preview, the
  "MDX & GFM supported" pill and the import/rejection note.
- The publishing card: Published switch, published date and tag chips.
- The "Live Blog Card Preview" panel with its Draft/Published badge and browser-chrome drawing.
- The duplicate Save/Cancel stack at the foot of the right column.

### Rebuild decisions (not copied)

- The split preview renders from a small local Markdown parser
  (`src/lib/admin/post-editor.ts`). `DataTable`, `BarChart` and `LineChart` are read from the
  snippet's own literal props and drawn with the real blog components, so an insert pill produces
  the same table or chart the post will publish; a snippet whose props are variables falls back to
  a labelled placeholder instead of guessing. The mock's benchmark figures (420 ms, 1,240,000 rows,
  +24%) are not reproduced because they would be invented facts.
- Insert snippets are valid component skeletons with obvious placeholder values, never measured
  results, and the existing MDX guard still compiles the source before saving.
- Tags are a real chip input bound to the existing comma-separated field; the switch is a
  `role="switch"` button bound to `published`; the title writes the slug until the slug is edited
  by hand.
- The form keeps `react-hook-form` + `postSchema` + the `savePost` Server Action (validation,
  error announcement, redirect to `/admin/posts`). No dependency was added.
- The mock's header and page shell are omitted because `src/app/admin/layout.tsx` already supplies
  them. The right rail is not sticky here: with three cards it is taller than a 900px viewport, so
  pinning it would hide the bottom actions.
- 44px primary controls, visible focus rings, `aria-invalid` and error ids, reduced-motion final
  state and both themes use the project tokens.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm test` (177 tests) and `npm run build` are clean.
- Create -> save -> edit -> delete was exercised through the real form and Server Action; no rows
  are left behind.
- 375 / 768 / 1280 in light and dark with no horizontal overflow, and zero running animations
  under `prefers-reduced-motion: reduce`.
- `axisTicks` now trims binary floating-point noise, so chart labels read `1.2` instead of
  `1.2000000000000002`; this also fixes the public blog charts, not only the preview.

### Screenshots

- `docs/stitch-review/2026-12-16-admin-new-post/stitch-admin-new-post-1280.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-1280-dark.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-375-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-768-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-filled-split-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-datatable-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-barchart-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-linechart-1280-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-components-1280-dark.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-studio-datatable-375-light.png`
- `docs/stitch-review/2026-12-16-admin-new-post/build-edit-1280-light.png`

## 2026-12-17 - Admin testimonials workspace (implemented, no generation)

| Field    | Value                                                                                          |
| -------- | ---------------------------------------------------------------------------------------------- |
| Project  | `projects/7500363567332011898` - "Koushik Portfolio - Experience Page"                         |
| Screen   | `projects/7500363567332011898/screens/9c9b828f0c7d4ddfb82af27c1e43e7cb`                       |
| Title    | Admin Testimonials - Koushik C (Interactive Studio)                                            |
| Render   | 2560x2186 `DESKTOP`; screenshot retrieved at 1280 (1280x1093 rendered)                         |
| Attached | canvas instance at (3834, 20654); screen already on the Stitch canvas                          |
| Model    | none - the owner supplied the link and asked for the screen to be implemented as it is         |
| Verified | screen metadata read with `get_screen`, screenshot downloaded and decoded, full HTML saved     |
| Used for | rebuilding `/admin/testimonials`                                                               |

### Prompt

None. The owner linked the screen in Stitch and asked for it to be implemented as it is; no
prompt was sent and no quota was spent.

### What was adopted

- The whole-page composition: title, subtitle and "New testimonial" button in the header row;
  four equal KPI cards (Total Testimonials, Published, Pending Consent, Public Page) with icon
  tiles, value readouts, status pills and progress bars.
- The toolbar: All / Published / Pending Consent filter pills with counts on the left, search
  with shortcut hint and sort select on the right.
- The empty state: dot-grid preview panel with the Empty State / Preview Sample toggle, wireframe
  testimonial card, then the centered "No testimonials yet" copy and "Add first testimonial"
  button. Search, filter and sort update the empty-state copy as in the mock.
- The sample card shape (quote tile, Consent Verified pill, quote, divider, avatar, name/role,
  Published toggle) and the Cmd/Ctrl+K search shortcut.

### Rebuild decisions (not copied)

- **Honesty (DESIGN 1.3.1 rank 2).** The mock's "Preview Sample" card shows an invented
  testimonial ("Ananya Rao, VP of Engineering, Vercel") and appends a nonexistent engagement.
  The rebuild keeps the sample-card toggle but shows synthetic placeholder copy ("Sample preview
  only...", "Sample name", "Role, company") and a visible "Illustration - sample layout, not a
  real testimonial or live data" caption. No invented person, quote or company ships.
- The dashboard is wired to real data: `getAdminTestimonials` counts drive the KPI cards, pill
  counts, bars and Public Page state (published AND consent, the same rule as the public page).
- Filters, search and sort keep the mock's visual language and work on the real rows; the sort
  select keeps a native `<select>` with an accessible label. Filtered-to-nothing results show a
  clear-filters panel instead of pretending the whole table is empty.
- With rows present, each testimonial renders a card with Edit and the shared confirm Delete
  dialog, plus a `role="switch"` publish toggle backed by the new `setTestimonialPublished`
  Server Action (which says when consent is still missing). A dashed "New testimonial" card
  closes the grid.
- The mock's admin header, footer and copyright line are omitted because
  `src/app/admin/layout.tsx` already supplies the header, nav and shell; the public footer links
  belong to the public site, not the admin.
- Rebuilt with project tokens (light and dark), lucide-react icons and existing shadcn Button;
  no Stitch HTML and no dependency added. The mock's Material palette is mapped to `--link`,
  `--success`, `--warning`, `--destructive`, `--card`, `--muted` and `--border`.
- 36px+ admin controls, visible 2px focus outlines, reduced-motion-safe pulse, aria-live
  announcements for result counts and the toast.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npx vitest run` (192 tests) and `npm run build` are
  clean.
- 375 / 768 / 1280 in light and dark: no horizontal overflow (`scrollWidth === innerWidth`),
  no console errors.
- Ctrl+K focuses the search field; the preview toggle, sample publish toggle, filter/search/sort
  empty-state copy and sample illustration caption all work; keyboard tab order reaches every
  control with a 2px solid focus outline.
- A temporary QA row was created through the real form, its card, Edit link and publish toggle
  were exercised, the confirm Delete dialog removed it and the list is back to zero rows.
- Reduced motion at 375 shows the final state (the pulse renders as a still dot).

### Screenshots

- `docs/stitch-review/2026-12-17-admin-testimonials/stitch-admin-testimonials-1280.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-1280-dark.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-768-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-768-dark.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-375-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-375-dark.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-sample-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-sample-1280-dark.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-sample-draft-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-empty-filtered-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-sample-375-light-reduced.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-row-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-row-published-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-testimonials/build-testimonials-row-375-light.png`

## 2026-12-17 - Admin status editor (implemented, revised screen, no generation)

| Field    | Value                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------ |
| Project  | `projects/7500363567332011898` - "Koushik Portfolio - Experience Page"                                 |
| Screen   | `projects/7500363567332011898/screens/a2628eb6405143a1abd22cd4b2b22c04`                               |
| Title    | Admin Status — Koushik C (Premium Interactive Studio)                                                  |
| Render   | 2560x2048 `DESKTOP`; screenshot saved at 1280 (1280x1024)                                              |
| Attached | canvas instance at (576, 23321) 1280x1024; `list_screens` and `get_project` agree                      |
| Model    | none - the owner supplied the link and a revised capture                                               |
| Verified | screen metadata read with `get_screen`; screenshot and 36,857-char HTML downloaded and decoded         |
| Used for | rebuilding `/admin/status`                                                                             |

### Prompt

None. The owner linked the screen in Stitch, asked for it to be implemented as it is, then edited
the visuals and asked for it to be inspected again. No prompt was sent and no quota was spent.

### Assets

- `docs/stitch-review/2026-12-17-admin-status/stitch-admin-status-1280.jpg`
- `docs/stitch-review/2026-12-17-admin-status/stitch-admin-status.html`

### What was adopted

- The page header: serif "Status" title, the availability line, and Reset / Save status buttons
  on the right.
- The two-column studio layout (7 / 5 from `lg`, stacked below) with Card 01 Status
  Configuration (numbered badge, activity icon, Presets pill, labelled `Status line (Required)`
  field with `n / 60` counter and progress bar, hint, and the four inline quick-fill chips in a
  wrapped row) and Card 02 Lamp Tone & Visibility (three tone cards with icon, tone dot,
  description and selected check; visibility row with native switch).
- The sticky right preview card: `Live Home Cover Preview` (or `Home Cover Preview` when hidden
  or empty), `Home cover` tag, Live / Hidden chip, dot-grid backdrop, miniature cover header
  (`Profile` + tone dot + uppercase line), skeleton placeholders, explanatory line, `Public
  header bar` footer and full-width Save status button.
- The success toast at the bottom right.

### Rebuild decisions (not copied)

- **Honesty (DESIGN 1.3.1 rank 2).** The mock's inline chips and preset samples include lines not
  in `PROFILE.md` ("Available for full-time", "Interviewing — open to offers", "Open to remote
  & hybrid", "Available for freelance data projects", "Currently heads down on research"). The
  rebuild's chips use only profile facts: Open to Data Analyst roles, Open to Business Analyst
  roles, Open to MIS Analyst roles and Working at ObjectWays (each sets a matching tone); the
  Presets cycle uses the default entry-level line, Working at ObjectWays and the relocation
  cities line. The preview footer replaces the mock's `koushikc.dev` domain with a real
  `View home` link to `/`; the mock's invented footer links and `© 2025` line are omitted.
- **Data wiring.** The page still reads `getAdminStatus` and writes through the existing
  `saveStatus` Server Action with the shared `statusSchema` (trimmed, required, max 60, tone
  enum, boolean). Both Save buttons submit the same react-hook-form; server field errors map to
  inputs and focus the first invalid field; Reset restores the saved server values; success shows
  the toast for 4 seconds, clears its timer on unmount and calls `router.refresh()`.
- The preview's Live/Hidden chip, heading and `Profile` line react to the edited values; turning
  visibility off leaves only `Profile`. Empty text reads `No status set`.
- The mock's admin header, nav, footer and copyright line are omitted because
  `src/app/admin/layout.tsx` already supplies the shell.
- Rebuilt with project tokens in both themes, lucide-react icons and the existing shadcn `Button`;
  native radio inputs, a labelled `fieldset`/`legend` and a native `role="switch"` checkbox keep
  keyboard and screen-reader behaviour. One new presentation class, `.status-dot-grid`, lives in
  `src/app/globals.css`; no dependency was added.
- 36px+ admin controls, visible 2px focus outlines, `aria-live` / `role="status"` feedback and
  reduced-motion final states (transitions off; no looping animations).

### Verified

- `npx tsc --noEmit` clean; `npm run lint` clean; `npm test -- --run` 23 files / 204 tests
  passed; `npm run build` clean.
- 375 / 768 / 1280 in light and dark: `scrollWidth === innerWidth` at every width, zero console
  errors, four suggestion chips rendered.
- Interactions at 1280 light: Presets cycles the label + tone and updates the preview; a chip
  fills label/tone/counter/preview; Working at ObjectWays selects the Working tone; the Closed
  radio card selects; visibility off flips the chip to Hidden and removes the status after
  Profile while keeping the form row; Reset restores the server values; Save returns the toast
  "Status saved. The home page is updated."; an empty label shows `Enter a status line.`, marks
  `aria-invalid`, announces via `role="alert"` and focuses `#status-label`.
- Keyboard: tab order reaches header, navigation, Reset, Save, Presets, the status input, all
  four chips, tone radios, the visibility switch, View home and the bottom Save with visible 2px
  focus outlines. Reduced motion at 375 shows zero running animations and the final layout.
- Stitch canvas verified: `list_screens` lists the screen and `get_project` contains its
  1280x1024 instance at (576, 23321).

### Screenshots

- `docs/stitch-review/2026-12-17-admin-status/stitch-admin-status-1280.jpg`
- `docs/stitch-review/2026-12-17-admin-status/build-status-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-1280-dark.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-768-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-768-dark.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-375-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-375-dark.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-preset-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-chip-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-hidden-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-saved-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-error-1280-light.png`
- `docs/stitch-review/2026-12-17-admin-status/build-status-375-light-reduced.png`

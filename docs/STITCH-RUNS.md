# Stitch run log

One entry per generation. Prompts are copied from the call that was made, never rebuilt from
memory. See `docs/STITCH-WORKFLOW.md` for the procedure.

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

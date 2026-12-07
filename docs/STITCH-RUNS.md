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

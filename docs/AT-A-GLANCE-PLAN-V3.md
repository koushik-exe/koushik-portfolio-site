# At a glance — round 3 design plan

Status: design review only. No `src/` change, no winner chosen, no implementation until the
owner names a screen.
Date: 2026-12-08.
Authority, in order: `AGENTS.md`, `PROFILE.md`, `DESIGN.md`, `docs/STITCH-WORKFLOW.md`, this plan.

---

## 1. Why round 3

The owner's note on the current Home 3.13 plate: the design is good, but he expects **more on the
visuals** — more crafted visual elements, more life and layered detail, at a world-class level.
The facts, the editorial light language and the short band stay. The visual layer is the thing
that changes.

## 2. The section's job (unchanged)

A recruiter should understand, in about three seconds:

1. who Koushik is (junior analyst, MBA Business Analytics, SQL · Excel · Python),
2. what he can do (automation pipeline, high-volume customer work, multi-line scope),
3. one or two real facts that prove it.

It must stay one short editorial band, not a KPI dashboard and not a second hero.

## 3. Exact content (only this; every line traces to PROFILE.md)

- Section label: `At a glance`
- Heading: `The short version.`
- Identity: `Junior Analyst at ObjectWays` / `MBA, Business Analytics` / `SQL · Excel · Python`
- Fact 1: `5` — stages in the n8n automation pipeline
- Fact 2: `30–100+` — inbound calls a day at Airtel Black
- Fact 3: `4` — service lines: Postpaid, Prepaid, DTH, Wi-Fi
- Fact 4: `7.64` — MBA CGPA, Business Analytics, 2023–2025
- Footer: `From the record — actual figures, not targets.`
- Safe micro-labels may only restate these: `SEARCH → LOG`, `DAILY`, `04 LINES`, `2023–2025`,
  `04 FACTS`, `01 / AT A GLANCE`.

No phone number, no personal email, no invented employer, metric, date, testimonial or chart.

## 4. Widths

| Width | Behaviour |
| --- | --- |
| 1280 | One plate across the 1104px content column, roughly 300–380px tall. One focal point, four facts readable as one proof system. |
| 768 | Plate stacks; identity block on top, proof below. Height roughly 380–460px. No horizontal scroll. |
| 375 | Same stack, 20px padding, facts stay 2×2 or become four compact horizontal strips. Height roughly 520–640px. No overflow at 320. |

The extra visual layer may add height only where it earns it; the band must stay visibly shorter
than a full section.

## 5. Visual directions for this round

Five genuinely different, highly detailed directions. All light, editorial, token-native, honest.

1. **Evidence Instrument** — the current plate pushed to an instrument board: one dominant
   bespoke diagram composition, layered frames, ruler ticks, crosshairs, dimension lines,
   registration marks, stamped seal, paper grain, a quiet top light. Four facts as one proof
   system with unequal visual weight.
2. **Analyst's Field Sheet** — a Swiss technical broadsheet: annotated drawing, hatching,
   dimension lines, crop marks, vertical index spine, four horizontal evidence strips with a
   diagram at the right edge.
3. **Signal Wall** — a poster-like asymmetric composition: oversized serif statement, one large
   five-node pipeline drawing spanning the plate, four compact fact blocks with strong figures
   and diagram rails. Bolder type scale, still warm paper.
4. **Ledger Spread** — a magazine two-page spread: fold line, page indices, vertical rules,
   tabular figures, margin annotations, one large CGPA arc, four ledger rows.
5. **Data Passport** — a compact record document: fine guilloche-like linework, seals, stamped
   fields, a visa strip of four diagrams, a clear identity block. Ornament earns its place by
   restating the facts.

Every direction may mix detail devices, but must not add copy, fake charts or dashboard chrome.

## 6. Visual system

- Warm paper `#f4f0e6`; white card `#ffffff`; hairline `#e2e0d8`; ink `#17191e`;
  navy `#13213c`; muted `#565a63`; signal blue `#1d4ed8`; accents blue / brass `#a16207` /
  teal `#0e7490` / graphite `#565a63`.
- Source Serif 4 display and figures; Inter reading text; JetBrains Mono labels and annotations.
- 8px spacing grid, 16–18px plate radius, hairline rules, subtle depth only.
- One accent per fact; colour is never the only cue.

## 7. Motion intent (the build handles it; the mock shows the resting state)

Card rises 8px and fades in once; cells stagger; accent rules and diagram bars draw; pipeline
nodes fire; the gauge sweeps; the CGPA arc fills; one quiet sheen crosses the plate. Hover tints a
cell, lifts the figure and brightens its diagram. Reduced motion shows the final state at once.

## 8. Review gate

1. Generate one base screen from the massive brief.
2. Generate five reimagined variants from it (`LAYOUT`, `COLOR_SCHEME`, `TEXT_FONT`, `REIMAGINE`).
3. Download every screenshot into `C:\Users\Koushik\Desktop\at-a-glance-review-v3\` and list every
   PNG path in the reply.
4. Stop. Do not edit `src/`, do not pick a winner, do not attach or implement.
5. The owner names the chosen file or screen.
6. Only then: log the run in `docs/STITCH-RUNS.md`, attach and verify, build, and test.

## 9. Gates that still bind

Privacy rank 1; honesty rank 2 (facts only from `PROFILE.md`); accessibility and motion safety
rank 3 (both themes, 375/768/1280, focus, reduced motion, no hidden content, no scroll-jacking).
Everything visual is rank 4 and free.

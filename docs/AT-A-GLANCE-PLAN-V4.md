# At a glance — round 4 plan (background-native)

Status: design review only. No `src/` change, no winner chosen, no implementation.
Date: 2026-12-08.
Authority, in order: `AGENTS.md`, `PROFILE.md`, `DESIGN.md`, `docs/STITCH-WORKFLOW.md`, this plan.

---

## 1. Owner feedback that drives round 4

Round 3 produced six white-card plates. The owner rejected all six:

> "nothing i like why means, every background is simple white card design only, it needs to be
> properly match with background right"

So the problem is the **surface**, not the facts or the type. The next round must not put a white
card on the page. The section has to feel continuous with the page background.

## 2. The real page surface

The site background is the Grainient "Paper daylight" field (`DESIGN.md` 2.9): warm paper
`#f4f0e6`, pale signal-blue bands `#e3eaf5`, a warm ivory centre `#fbf8f1`, a neutral daylight
`#f1f3f8`, fine grain and a very slow drift. The section must look like it belongs to that field,
not like a rectangle pasted on top of it.

## 3. The section's job (unchanged)

A recruiter should understand, in about three seconds: who Koushik is, what he can do, and one or
two real facts that prove it. One short editorial band, not a KPI dashboard and not a second hero.

## 4. Exact content (only this; every line traces to PROFILE.md)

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

## 5. Surface rule for this round

**No white card. No opaque white panel. No floating rectangle.** The section must use one of these
background-native strategies, and the mock must show how its edges meet the page:

1. **Open ledger** — no container at all; type, rules and diagrams sit directly on the page field.
2. **Paper wash** — a soft tonal band made from the page stops (paper / ivory / pale blue), with a
   hairline at most; it reads as a section of the page, not a card.
3. **Atmospheric fade** — a full-bleed band whose top and bottom edges dissolve into the Grainient;
   no hard border, no white fill.
4. **Cut-paper layer** — a deeper warm-paper layer with a deckled or cut edge, layered over the
   page, never white.
5. **Ink field** — one solid ink or signal-blue field used as a poster device, with the rest of the
   facts directly on paper; no white card.

The build will use the real Grainient and tokens, so the mock only needs to prove the surface idea.

## 6. Widths

| Width | Behaviour |
| --- | --- |
| 1280 | One band across the 1104px content column, roughly 300–400px tall. No card edge; the page field is visible around and through it. |
| 768 | Band stacks; identity above proof. Height roughly 380–460px. |
| 375 | Same stack, 20px gutter; facts stay 2×2 or four compact rows. No overflow at 320. |

## 7. Visual directions for this round

1. **Open Ledger** — a full-width editorial ledger on the page: large serif statement, three
   identity rows, four facts in a ruled row, diagrams as ink drawings, spine and tick marks; no
   container, only hairlines that fade at the edges.
2. **Paper Wash** — a tonal band blended from the page stops, with a soft top light; facts as a
   2×2 or four-column ledger, accents as thin rules and instrument drawings. No white.
3. **Atmospheric Field** — a full-bleed band with a soft radial/linear glow that matches the
   Grainient; the facts float in the field with generous space, thin rules and one dominant
   pipeline drawing. Edges dissolve.
4. **Cut-Paper Record** — layered warm-paper sheets (paper, ivory, pale blue) with cut or deckled
   edges and a fine shadow; facts stamped onto the layers; no white card.
5. **Ink Poster** — one solid navy or signal-blue field as the focal device, the rest of the facts
   directly on the paper; oversized serif figures, diagram rails, crop marks.

Every direction keeps the Editorial Swiss Ledger type system (Source Serif 4 / Inter / JetBrains
Mono), the four record accents and the same exact facts.

## 8. Motion intent

Entrance: the band fades/rises once; cells stagger; rules and diagrams draw; the pipeline fires;
the gauge sweeps; the CGPA track fills; one quiet sheen. Hover: a fact tints, its figure lifts and
takes its accent, its diagram brightens. Reduced motion renders the final state immediately.

## 9. Review gate

1. Generate four independent background-native concepts (not variants of a white-card base).
2. Download every screenshot into `C:\Users\Koushik\Desktop\at-a-glance-review-v4\` and list every
   PNG path in the reply.
3. Stop. Do not edit `src/`, do not pick a winner, do not attach or implement.
4. The owner names the chosen file or screen.
5. Only then: log the choice, attach and verify, implement with `PROFILE.md` copy, run the gate.

## 10. Gates that still bind

Privacy rank 1; honesty rank 2 (facts only from `PROFILE.md`); accessibility and motion safety
rank 3 (both themes, 375/768/1280, focus, reduced motion, no hidden content). Everything visual is
rank 4 and free.

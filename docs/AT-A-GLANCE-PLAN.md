# At a glance — redesign plan

Status: implemented 2026-12-07 as Home 3.13. The owner chose "Crafted Editorial Ledger"
and "Technical Specimen Sheet" and asked for a mingle; the first build was 480px at
1280 and was compacted to 314px after the "looks soo big" review.
Date: 2026-12-07.
Authority, in order: `AGENTS.md`, `PROFILE.md`, `DESIGN.md`, this plan.

---

## 1. What I inspected

- The current section: `src/components/home/hero-ledger.tsx`, `hero-meta.tsx`,
  `home-board.tsx`, `src/lib/home.ts`, and the old `proof-ledger.tsx`.
- The approved Stitch reference: **“The Analyst Stack”**,
  `projects/9757286514949987213/screens/a208bcedb4d749c883203d146073792c`,
  plus its built components `toolkit-section.tsx`, `core-tool-card.tsx`,
  `workflow-panel.tsx`, `inventory-panel.tsx`, `bento-card.tsx`, `section-opener.tsx`.
- The Stitch design system **“Editorial Swiss Ledger”**
  (`assets/d14cc6f7f3f546e4a8d924a23d7aa1cb`): Source Serif 4, Inter, JetBrains Mono.
- The live tokens in `src/app/globals.css`: warm paper `#f4f0e6`, white card, paper
  hairlines, ink `#17191e`, navy `#13213c`, signal blue `#1d4ed8`, ochre, teal and the
  four `--record-*` accents.
- `PROFILE.md` lines 8–12, 18–24, 26–33, 36–49, 52–71 and 73–75.
- The owner’s review: every dark-panel and equal-card option was rejected. The only
  Stitch design approved is “The Analyst Stack”. The section must be **very short**,
  understandable at a glance, and must not read like a KPI dashboard.

---

## 2. Why the current “At a glance” fails

1. **Four equal dark cards.** The eye has no focal point; it must read four boxes in
   sequence. That is the opposite of “at a glance”.
2. **Wrong visual language.** A fixed dark panel sits beside the light, editorial
   Analyst Stack. It reads as a dashboard widget dropped onto a document.
3. **Too tall.** The band is 400px at 1280 and 473–485px below `xl`. The current page
   already has a hero; this section repeats it instead of compressing it.
4. **Decorative diagrams, not information.** The pipeline dots, range bar, service pills
   and CGPA track are static and carry no new meaning. They fill space, which makes the
   section feel slower.
5. **No takeaway.** It answers “what are four facts?” but not “who is this and why should
   I keep reading?”.
6. **Template rhythm.** Four identical cards is the most generic possible composition.
   The approved Analyst Stack feels designed because it varies scale, accent and grouping.

---

## 3. What makes “The Analyst Stack” work

- **Editorial contrast:** Source Serif 4 display, Inter reading text, JetBrains Mono
  metadata. Three voices, each with one job.
- **White cards on warm paper**, separated by 1px hairlines, not shadows.
- **One accent per cell**, used on a thin rule and a small glyph, so four cards do not
  become four equal blocks.
- **Generous space:** the cards breathe; the eye rests between groups.
- **A real section opener:** `02 / TOOLKIT` in mono blue, then a serif heading and one
  plain intro line.
- **Composition with hierarchy:** four small tool cards above, one 5/5 pair of larger
  panels below. The page is not a single row of identical boxes.
- **Only real facts:** no invented metrics, no fake dashboard charts.

The new “At a glance” must inherit that language, not the dark-strip language.

---

## 4. Direction: “The short version”

One compact editorial proof card, not a dashboard strip.

- **Left (5/12): the who.** A mono eyebrow, a serif heading, and three short identity
  lines. No paragraph.
- **Right (7/12): the proof.** Four facts in a 2×2 grid inside the same card, divided by
  hairlines. Each fact has a category, a large figure, a short label and one accent rule.
- **Footer:** one mono line, `From the record — actual figures, not targets.`
- **One focal point:** the serif heading and the identity block. The four facts support it
  instead of competing with it.
- **Target height:** 280–340px at 1280, against 400px today. At 768/375 the card stacks,
  but the facts stay 2×2 so the scan is still short.

The card is one surface. The four facts are cells in that surface, not four standalone
cards. That is the difference between “The Analyst Stack” and a KPI row.

### Why this beats the one-row strip

- A single row of four numbers has no “who”. The recruiter sees data but not the person.
- The left block gives one plain sentence of context, then the proof. That is the 3-second
  story: **analyst → background → evidence**.
- It is still short: one card, two columns, four facts, one footer.

---

## 5. Exact content and sources

Every string below traces to `PROFILE.md`. Nothing is invented.

| Slot | Copy | Source |
| --- | --- | --- |
| Section label | `At a glance` | owner / existing section |
| Heading | `The short version.` | derived from the section job; approve |
| Identity 1 | `Junior Analyst at ObjectWays` | line 10 |
| Identity 2 | `MBA, Business Analytics` | lines 69–70 |
| Identity 3 | `SQL · Excel · Python` | lines 27–28 |
| Fact 1 figure | `5` | line 61 |
| Fact 1 label | `stages in the n8n automation pipeline` | line 61 |
| Fact 2 figure | `30–100+` | line 46 |
| Fact 2 label | `inbound calls a day at Airtel Black` | line 46 |
| Fact 3 figure | `4` | line 48 |
| Fact 3 label | `service lines: Postpaid, Prepaid, DTH, Wi-Fi` | line 48 |
| Fact 4 figure | `7.64` | line 70 |
| Fact 4 label | `MBA CGPA, Business Analytics, 2023–2025` | lines 69–70 |
| Footer | `From the record — actual figures, not targets.` | honest framing, existing copy |

Optional quiet link: `Full experience →` to `/experience`, only if it does not make the
card feel like a second hero. The hero already has a “Full experience” link under the
lanyard; if it is redundant, omit it.

No phone number, no personal email, no invented client, no “3+ years”, no testimonials.

---

## 6. Layout

### 1280

- Full content width, one white card on warm paper, 1px `--border`, 16px radius,
  28–32px padding.
- 12-column grid inside the card:
  - left 5 columns: eyebrow, `The short version.` at 36–40px serif, three identity lines,
    optional link.
  - right 7 columns: 2×2 fact grid, hairline dividers, each cell 44–56px figure.
- Footer rule spans the card; `From the record…` at the left, `04 facts` at the right.
- Target height 280–340px.

### 768

- The card stacks: identity block on top, 2×2 facts below, one hairline between.
- Identity heading stays 34–36px; figures 40–48px.
- Height roughly 340–380px.

### 375

- Same stack; card padding 20px.
- Identity lines wrap cleanly; heading 30–32px.
- Facts stay 2×2, figures 36–40px, captions 12–13px.
- No horizontal overflow at 320px.

---

## 7. Visual system

- **Surface:** `--card` white on `--background` warm paper; dark theme uses the existing
  `--card` night surface and `--border`. No fixed dark panel.
- **Type:**
  - eyebrow and category: JetBrains Mono 10–11px, uppercase, 0.16em tracking.
  - heading: Source Serif 4, 36–40px, weight 600, tight tracking.
  - identity lines: Inter 15–17px; the role in medium/semibold ink, the rest muted.
  - figures: Source Serif 4 56–64px, weight 600, line-height 1, tight tracking; the
    approved editorial voice, not a generic dashboard sans.
  - labels: Inter 13–15px, `--muted-foreground`, two lines maximum.
- **Accents:** one per fact, from the existing record channels:
  - Pipeline: `--record-1` blue.
  - Volume: `--record-2` brass/ochre.
  - Scope: `--record-3` teal.
  - Academic: `--record-4` graphite.
  Used on a 2px rule under each cell and a small line icon. Colour is never the only cue.
- **Icons:** lucide line icons, 16px, one per fact (`Workflow`, `PhoneCall`, `Layers`,
  `GraduationCap`), in the cell accent, `aria-hidden`. They echo the tool glyphs in the
  Analyst Stack without adding decorative charts.
- **Rules:** 1px `--border` between cells; one footer rule; no shadows heavier than a
  subtle 0 1px 2px tint, or none at all.
- **Atmosphere:** one very subtle top-light gradient or sheen inside the card. No neon,
  no dark panel, no glass.

---

## 7a. Detail layer (owner feedback, 2026-12-07)

The first light batch was too quiet. The next concept must add **small, crafted visual
details** without adding copy or height. The detail layer is allowed to include:

- a faint 12-column or baseline grid visible at the card edges;
- corner registration marks, crop marks and small ruler ticks;
- a section index (`01 / AT A GLANCE`) and a `04 FACTS` counter;
- one small bespoke diagram per fact, restating the fact: a 5-node pipeline
  (`Search → Log`), a 30–100+ range gauge with bound ticks, four service-line segments,
  a 76.4% CGPA arc or tick track;
- micro-icons in each fact's accent colour;
- hairline dividers with small crosshairs at intersections;
- a subtle paper grain/noise texture and a very soft top-light gradient;
- one inset panel or second hairline frame for depth;
- a small `From the record` stamp or seal;
- micro-typography: superscript indices, units, tabular figures, small caps, en dashes;
- hover affordances: spotlight, accent underline, number lift (the PNG shows the
  resting state; the cues are still visible);
- a quiet vertical spine label on the left edge;
- a thin accent bracket framing the section.

Every detail must earn its place. No fake charts, no invented data, no extra paragraphs,
no dark full-page panel, no four equal standalone cards, no generic dashboard chrome.
The section must stay one short band and remain readable at 375px.

---

## 8. Motion

The PNG is a still; the build must not be static.

- **Entrance:** the card fades in and rises 8px once; the identity block enters first,
  then the four fact cells stagger by ~60ms; each accent rule draws from 0 to full width.
- **Hover:** a cell gets a faint accent tint, its figure moves to the accent colour, its
  icon nudges 2px, its rule brightens.
- **Ambient:** one very slow, low-opacity sheen crosses the card on a long loop. It must be
  pausable or absent when reduced motion is set.
- **Reduced motion:** everything renders in its final state immediately. No opacity 0, no
  transform, no loop.
- **No count-up** that hides the real figure; the server HTML always contains `5`,
  `30–100+`, `4`, `7.64`.
- Cleanup on unmount with Motion `useEffect` cleanup or `useGSAP`. No layout-property
  animation; CLS under 0.1.

---

## 9. Accessibility

- The section is labelled by an `h2` (`At a glance`).
- Facts use a `dl` (`dt` category/label, `dd` figure/caption) or an ordered list with real
  text; no figure is an image.
- Icons, rules and the sheen are `aria-hidden`.
- The optional link is the only interactive element; it keeps the global focus ring and a
  44px target.
- Contrast: check both themes at the final token values. The brass/teal accents are used
  on rules and icons, not as the only carrier of text.
- No content depends on JS. Reduced motion and no-JS show the final card.

---

## 10. Massive Stitch brief

The brief below is the one to send. It is intentionally long: Stitch gets the job, the
approved reference, the full content, the visual system, the three widths, the motion
intent and the quality bar, then the freedom to design.

> Design one section for the home page of Koushik C, a data analyst. The section is
> “At a glance”. This is a 2026 portfolio for recruiters and hiring managers in India.
>
> **The approved reference.** The site already has a section called “The Analyst Stack”
> that the owner loves. It is editorial and light: warm paper, white hairline cards,
> Source Serif 4 display, Inter body, JetBrains Mono labels, one thin accent rule per
> cell, generous whitespace, calm density. It feels like a well-made analyst’s working
> paper, not a SaaS dashboard. Match that level of craft. This new section must look like
> it belongs beside it.
>
> **The problem.** The current “At a glance” is four equal dark cards. It is heavy,
> static, generic and disconnected from the light editorial page. The owner rejected every
> dark-panel and equal-card direction.
>
> **The job.** A recruiter should understand who Koushik is, what he can do, and one or two
> facts that prove it in three seconds. They will not read a paragraph. Make the section
> very short and instantly scannable.
>
> **Exact content. Use only this. Do not invent facts, dates, employers, metrics,
> testimonials or extra copy.**
>
> - Section label: “At a glance”
> - Optional short heading: “The short version.”
> - Identity: “Junior Analyst at ObjectWays” / “MBA, Business Analytics” /
>   “SQL · Excel · Python”
> - Fact 1: 5 — stages in the n8n automation pipeline
> - Fact 2: 30–100+ — inbound calls a day at Airtel Black
> - Fact 3: 4 — service lines: Postpaid, Prepaid, DTH, Wi-Fi
> - Fact 4: 7.64 — MBA CGPA, Business Analytics, 2023–2025
> - Footer: “From the record — actual figures, not targets.”
>
> **Recommended composition, as a starting point, not a cage.** One compact editorial
> card spanning the content width, roughly 280–340px tall at 1280. A 5/7 split: the left
> side carries the section label, a serif heading and the three identity lines as a short
> ruled list; the right side carries the four facts in a 2×2 grid separated by hairlines.
> The left side is the “who”, the right side is the “proof”. One focal point. The four
> facts read as one proof grid inside a single card, not four standalone cards. At 768 and
> 375 the card stacks, and the facts stay 2×2.
>
> **Visual language.** Warm paper page #f4f0e6; white card #ffffff; 1px hairline
> #e2e0d8; ink #17191e; navy #13213c; muted #565a63; signal blue #1d4ed8; one accent per
> fact from blue, brass/ochre, teal and graphite. Source Serif 4 for the heading and the
> figures; Inter for the identity and labels; JetBrains Mono for the eyebrow and
> categories. 8px spacing grid, 16px card radius, no heavy shadows, no pills, no fake
> charts. One subtle top-light gradient or sheen is allowed. Thin accent rules and small
> line icons give each fact its own identity.
>
> **Motion intent (the build will handle it; show the still).** On scroll the card rises
> 8px and fades in; the four accent rules draw left to right; the cells stagger. On hover a
> cell tints, its figure moves to its accent colour and its rule brightens. A very slow,
> quiet sheen can cross the card. Reduced motion shows the final state immediately.
>
> **Non-negotiables.** Extremely short, instantly scannable, premium, credible for an
> entry-level analyst. No fake charts, no invented data, no extra copy, no dark full-page
> panel, no four equal standalone cards, no generic SaaS dashboard chrome. It must feel
> like “The Analyst Stack”, not like a KPI dashboard.
>
> **Full creative freedom.** You may reinterpret the composition, type scale, texture and
> micro-detail. Surprise me with your strongest concept. The composition above is a
> starting point; if you find a stronger way to tell the same three-second story, take it.

---

## 11. Review gate

1. Generate one base screen from the brief.
2. Generate five reimagined variants from it (`LAYOUT`, `COLOR_SCHEME`, `TEXT_FONT`).
3. Download every screenshot into a clearly named review folder and list every path.
4. Stop. Do not edit `src/`, do not attach a winner, do not implement.
5. The owner reviews the PNGs and names the chosen file or screen.
6. Only then: log the run in `docs/STITCH-RUNS.md`, attach and verify the chosen screen,
   generate the dark counterpart, and implement.

Review folder target: `C:\Users\Koushik\Desktop\at-a-glance-review-v2\`.

Round 1 (`at-a-glance-review\`) was judged too quiet by the owner and is now
historical. Round 2 adds the detail layer in section 7a.

---

## 12. Implementation plan after approval

Files likely to change:

- `src/components/home/hero-ledger.tsx` — replace the current card implementation with
  the approved composition.
- `src/components/home/glance-card.tsx` (new client island, if motion is used) — the
  entrance, hover and sheen.
- `src/lib/home.ts` — adjust `homeProof` labels/accents if the approved design needs it.
- `src/app/globals.css` — add or repurpose the glance tokens only if the approved design
  needs new values; otherwise use `--card`, `--border`, `--muted-foreground`, `--link`
  and `--record-*`.
- `DESIGN.md` §25.6 — rewrite after the build, not before.
- `docs/STITCH-RUNS.md` — log the chosen run.

Build order after approval:

1. Build the static Server Component with the approved layout and exact copy.
2. Add the Motion client island (entrance, hover, sheen, reduced motion).
3. Check 375/768/1280, both themes, keyboard, reduced motion, no overflow.
4. Run `npx tsc --noEmit`, `npm run lint`, `npm run build`.
5. Describe the result in words; no commit until the owner reviews the build.

---

## 13. Verification checklist

- [ ] Every fact traces to `PROFILE.md`; derived strings marked.
- [ ] No invented metrics, employers, dates or testimonials.
- [ ] No email, phone or `mailto:`.
- [ ] One `h2` for the section; facts in a `dl` or list; icons `aria-hidden`.
- [ ] Visible focus on the optional link; 44px target.
- [ ] Both themes checked; contrast measured.
- [ ] 375/768/1280; no horizontal overflow at 320.
- [ ] Reduced motion renders the final state; no hidden text.
- [ ] No layout shift; no animation of layout properties.
- [ ] `tsc`, lint and build pass.
- [ ] The section is visibly shorter than the current 400px band.
- [ ] It reads as a sibling of “The Analyst Stack”, not a dashboard.

---

## 14. Decisions for the owner after the PNG review

1. Which concept should be built? (Base or one of the five variants.)
2. Keep the optional `Full experience →` link, or leave the card purely scannable?
3. Figures in Source Serif 4 (editorial) or Inter (product-like)? The plan recommends
   Source Serif 4 to match the Analyst Stack.
4. Icons in each fact, or rules only?
5. After approval: generate the dark counterpart and implement.

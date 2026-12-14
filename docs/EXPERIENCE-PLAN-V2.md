# /experience — design plan v2 (2026-12-14)

Round 1 produced five 2560px stills. All five were reviewed at full size. This document
records what failed, then replaces the component checklist with one page concept. Round 2
is built from this plan only. It is still a design review: no `src/` edit, no attachment,
no winner chosen.

## 0. Inspection of round 1 — why every candidate failed

The five files are `01-open-career-ledger`, `02-record-instrument-board`,
`03-editorial-cv-spread`, `04-night-record`, `05-technical-specimen-sheet`.

**What they actually are.** One skeleton, five skins. Every still is: masthead → horizontal
career ruler → two-column body (experience left, education right) → full-width skills table →
button row. Screen 03 is screen 01 with a different "OVVERLAPPING SPANS" label; screen 05 adds
two mono labels to 03; screen 04 is 03 in dark. The "editorial spread" and "technical specimen
sheet" directions never appear in the output.

**The specific failures, visible in the pixels:**

1. **A dead right column.** Experience ends around y=1720 and education ends at y=1050, so the
   right 36% of the 4076px page is empty from the certification to the skills section — roughly
   900px of nothing. The page reads as a document that ran out of content.
2. **The timeline collides.** A six-year ruler is compressed into a 2300px strip at 11px labels:
   the Altruist band overlaps the MBA span, "ObjectWays Aug 2026 – Present" floats above the
   track outside its own segment, and the "gap" is an unreadable dotted line. The strip reads
   as a progress bar, not a career.
3. **No focal point.** "Junior Analyst" is ~36px, "Business Associate" ~34px, "MBA" ~30px and
   the h1 ~56px. The current role is not the largest element after the title, so the eye lands
   on the h1 and then drifts.
4. **Every instrument is a thumbnail.** The egocentric frame is a 150×70 sketch; the calls
   range is a 170px bar; the service lines are four literal chips; the BBA track is a
   dashboard-style progress bar. They restate facts but do not earn their space.
5. **Education is a sidebar, not a chapter.** Three loose rows in 430px of width, 100px of
   vertical air each, with no ruled academic treatment. It is the second most important thing
   on the page and looks like a footnote.
6. **The skills table is the least designed block.** Seven full-width rows of mono label +
   Inter value, each 60px tall, with no hierarchy and no visual key. It occupies the final
   third of the page like an afterthought.
7. **Label soup.** Mono uppercase micro-labels appear on every element ("CAREER RECORD",
   "OVERLAPPING SPANS", "FIG. 01", "TWO ROLES", "01 / EXPERIENCE"). With no type-scale jump or
   colour hierarchy, this reads as a template, not a record.
8. **No composition.** Every block is a bordered rectangle of similar weight on the same
   grid, with equal 40px paddings and no overlaps, bleeds, hanging numerals or margin logic.
9. **Duplicate and reordered content in 02.** "Download resume" appears twice; the
   certification row is placed above the MBA and BBA rows.
10. **Only one surface.** Four paper pages and one dark page with the same geometry — a theme
    swap, not a design direction.

**Root cause.** The round-1 prompt was a component checklist ("header, ruler, split, plate,
ledger, matrix, actions") so the model reproduced the checklist. It also fixed the horizontal
ruler and a 7/5 body split, which are the two devices that create the collisions and the dead
column. Round 2 must specify one composition and explicitly forbid that skeleton.

## 1. The job

A recruiter or hiring manager opens `/experience` from the nav or the home "Record" section.
In one short scroll they must get the complete, honest record: the current role and its duties,
the previous role, the two degrees, the certification, the analyst skills, and the resume
action. They should leave thinking *entry-level, careful with detail, real work experience,
MBA in Business Analytics*. The page is the detail view of the home record, not a second home
page. One `h1`. The current role is the largest element after it. No "senior" framing.

## 2. The single concept — "The Career Ledger"

One continuous vertical record, bound on the left. A narrow **marginalia rail** carries the
years, the entry indices and the running label; a wide **body** carries the chronology, newest
first. The rail is the spine of the page, not a widget at the top. The current role is the only
dark surface and the only element that breaks the grid. Education is the second chapter on the
same spine, not a sidebar. Skills close as a reference schedule. The page reads 2026 → 2020
like a document, and the honest gap between Jan 2026 and Aug 2026 is visible in the dates
without a ruler that has to compress six years into one strip.

Why this concept wins:

- No dead column: the body is full width for every entry; nothing is parked in a right rail.
- No label collision: years sit in their own margin, aligned to entry tops.
- Clear hierarchy: the ink specimen card is the only dark object on the page.
- The same spine gives the page a narrative (time) and a navigation (sections).
- It is native to the site's "record / ledger" language, but it is a new composition.

## 3. Content — exact copy, from PROFILE.md only

- Running head: `KOUSHIK C · CAREER RECORD`, `2020 — 2026`.
- Eyebrow: `EXPERIENCE`; h1: `Experience`.
- Intro: "Two roles, newest first: AI data annotation and quality at ObjectWays, then customer
  support for Airtel at Altruist Technologies."
- Summary: "Junior Analyst at ObjectWays, Karur, working on AI data annotation and quality for
  egocentric (first-person image and video) and NLP text projects. MBA graduate specializing in
  Business Analytics, skilled in SQL, Python and Microsoft Excel for turning raw data into
  business insights. Self-driven in building Python automation projects. Strong stakeholder
  communication, built in a customer-facing corporate role."
- Practical rail: "Based in Karur, Tamil Nadu, India" · "Open to relocate: Chennai, Bengaluru,
  Coimbatore" · "English (professional working), Tamil (native)".
- Section 01: `01 / EXPERIENCE`.
- Role 1: `Aug 2026 – Present`; `Junior Analyst`; `ObjectWays · Karur (on-site)`.
  - "Annotate and review egocentric image and video data and NLP text data for AI training
    projects, following detailed project guidelines and annotation standards."
  - "Run quality checks, identify inconsistencies and keep accuracy and consistency high across
    assigned tasks."
  - "Work to daily quality and productivity targets, coordinating with the team to meet project
    deadlines."
- Role 2: `Aug 2025 – Jan 2026`; `Business Associate`; `Altruist Technologies Pvt. Ltd. ·
  Client: Airtel, Bengaluru (on-site)`.
  - "Supported Airtel's premium “Airtel Black” customer segment, handling 30 to 100+ inbound
    calls per day depending on call flow."
  - "Resolved queries and complaints across 4 service lines: postpaid, prepaid, DTH,
    Wi-Fi/broadband."
  - "Trained on the email support process before moving to voice; strengthened communication,
    active listening and problem-solving under pressure."
- Section 02: `02 / EDUCATION`.
  - MBA: `2023–2025`; `MBA, Business Analytics`; `Rathinam Global University, Coimbatore`;
    `Business Analytics (primary), Marketing (secondary)`; `CGPA 7.64`.
  - BBA: `2020–2023`; `BBA`; `Valluvar College of Science and Management, Karur`; `69.6%`.
  - HDCA: `2021`; `Honor Diploma in Computer Application (HDCA)`; `Computer Software College`;
    `Advanced Excel, SQL and MS Office`.
- Section 03: `03 / SKILLS`; seven groups, exact PROFILE values:
  - Databases and querying — SQL, PostgreSQL.
  - Programming — Python (scripting, automation, file handling).
  - Data and spreadsheets — Microsoft Excel (advanced), Google Sheets, data cleaning, data
    analysis.
  - Analytics and automation — business analytics, workflow automation (n8n), local LLMs
    (Ollama).
  - Tools — MS Word, MS PowerPoint, Canva.
  - Soft skills — communication, problem solving, critical thinking, adaptability, time
    management.
  - Languages — English (professional working), Tamil (native).
- Closing: "Open to analyst roles in Chennai, Bengaluru or Coimbatore."
- Actions: `Download resume` (renders only when `RESUME_URL` is set), `Contact`, `View projects`.
- Key: `02 roles` · `02 degrees` · `01 certification` · `2020—2026`.

## 4. Page anatomy at 1280

Canvas 1280. Outer gutter 64. Left rail 152. Gap 32. Body 968. One 12-column grid runs through
the body; the rail is outside it. Section rhythm 128px; entry rhythm 88px.

The rail is built as a grid column, not as a separately flowed list: every section and every
entry is one row of `[152px rail][32px gap][968px body]`, so a rail year and its entry always
start on the same y. A 1px vertical rule runs the full height behind the nodes.

### 4.1 Masthead (0–620px)

- Top hairline with mono running head, 11px, both ends.
- Rail: a vertical running label `CAREER RECORD · 2020—2026`, 10px mono, rotated 90°, with a
  1px rule and a small crop mark. It starts the spine.
- Body:
  - Eyebrow `EXPERIENCE` 11px mono with a 24px rule.
  - H1 `Experience`, Source Serif 4, **96px**, weight 600, line-height 0.92, tracking −0.035em.
    It sits on the first two columns and is allowed to hang 8px into the rail.
  - Intro, 24px/1.35, max 60ch, directly under the h1, not in a right column.
  - Summary, 17px/1.65, max 62ch, muted ink, under the intro.
  - Practical rail: three ruled cells, mono 10px labels (`BASED`, `RELOCATE`, `LANGUAGES`) and
    15px values; a 1px rule above and below; 42px tall.
  - Key: one line at the right, serif numerals 28px + mono labels: `02 roles`, `02 degrees`,
    `01 certification`, `2020—2026`. No boxes.
  - Actions: `Download resume` as a 44px ink button; `Contact` as a text link with an arrow.
- The masthead ends on a full-width hairline, and the spine passes through it.

### 4.2 Section 01 — Experience

- Rail: serif `2026` at 64px, 30% ink, `PRESENT` mono 10px; a filled 8px signal-blue node on
  the spine, halo 20% blue.
- Body: `01 / EXPERIENCE` 11px mono, then the current role.

**Current role — the ink specimen card.** Body width (968px), 440px tall, navy #13213c, radius
12px, one thin specular top rim. It starts at the body edge so the rail and its 2026 stay
visible; a 12px blue tab extends into the gap and the blue node sits on the spine beside it.
Inside: left 58%, padding 44. Mono date `AUG 2026 — PRESENT`; h2 `Junior Analyst` in light ink,
**64px** serif; org 16px light-muted; 3 duty bullets 16px/1.65, max 52ch, separated by 14px.
Right 42%: a 300×260 specimen plate, 1px light hairline frame, label
`DUTY ILLUSTRATION · EGOCENTRIC FRAME`, the drawing (16:9 viewport, two bounding boxes with
mono tags, three token lines, a four-tick QA row), and the caption
`Fig. 01 · duty illustration · published duties, not measured data`.
A rotated mono tab `CURRENT / 2026` on the right edge of the card.

**Previous role.** Rail: serif `2025` 56px, `JAN 2026` mono, a hollow 7px brass node.
Body: `02` index, date, h3 `Business Associate` **40px**, org, 3 bullets, and a 320px
instrument column on the right of the body (not another rail — it sits inside the body):
- `INBOUND CALLS / DAY`: two bound ticks at `30` and `100+`, a 1px line between them, serif
  figures 40px; caption `range, not an average`.
- `SERVICE LINES`: four labels on one measured rule with tick marks — postpaid, prepaid, DTH,
  Wi-Fi — not chips.
- `Fig. 02 · duty illustration · published duties, not measured data`.
No panel, no card; just hairline rules and air.

### 4.3 Section 02 — Education

- Rail: `2020—2025` in 36px serif, `EDUCATION` mono, hollow teal node; `02 / EDUCATION` in the
  body. The academic ledger is three grid rows with a fixed `220px | 1fr | 260px` structure —
  year column, degree column, score column — not cards, and never inline score text over the
  institution.
  - **MBA** row: left column `2023` 40px serif + `–2025` 12px mono, a 40px graduation glyph and
    `DEGREE 01`; middle `MBA, Business Analytics` **34px**, institution 15px, the primary/
    secondary note; right column `CGPA` mono label, **7.64** in 96px serif with a 60px rule.
    No scale, no bar, no `/10`.
  - **BBA** row: left `2020` + `–2023`, book glyph, `DEGREE 02`; middle `BBA` 32px, institution;
    right a real 0–100% measured track 220px wide with `0%`, `50%`, `100%` ticks, a 1px fill to
    69.6%, and **69.6%** in 56px serif at the track's right end. This is the only percentage bar
    on the page.
  - **HDCA** row: left `2021` + `CERTIFICATION`; middle `Honor Diploma in Computer Application
    (HDCA)` 24px, institution, three tools; right an 80px engraved seal reading `HDCA` / `2021`
    — a decorative stamp, not a certificate image.
- Rows separated by hairlines that start at the spine and stop 24px short of the right edge.

### 4.4 Section 03 — Skills

- Rail: `03` serif index, small `REFERENCE` label.
- Body: a two-column reference index, 4 groups left, 3 right, with 1px rules between groups.
  Group labels mono 10px uppercase; values Inter 16px/1.55. Each group is a key/value row with
  a hanging letter `A`–`G` in the margin of the index. No chips, no bars, no percentages.
- The index ends on a full-width rule.

### 4.5 Closing

- 88px of air, then a 1px rule.
- Left: "Open to analyst roles in Chennai, Bengaluru or Coimbatore." 26px serif.
- Right: `Download resume` (ink), `Contact` (outline), `View projects` (text + arrow), all 44px,
  one line each, no wrapped button labels, 16px gaps.
- Below: `END OF RECORD · 2020—2026` 10px mono, plus a small crop mark.

## 5. Type, colour, spacing

- Source Serif 4: h1 96, current role 64, previous role 40, MBA 36, years 56–64, CGPA 96,
  BBA score 56, closing 26. Weight 600 for titles, 400 for the large years.
- Inter: intro 24, body 17, org 15, values 16, caption 13.
- JetBrains Mono: eyebrows/labels 10–11, tracking 0.16em; years and dates tabular.
- Palette: paper #f4f0e6; ivory #fbf8f1; ink #17191e; navy #13213c; muted #565a63; signal
  #1d4ed8; brass #a16207; teal #0e7490; hairline #e2e0d8; light text #fbf8f1.
- Colour is always paired with text. The blue node is the only saturated dot on the page; brass
  marks the previous role; teal marks education. One dark surface only.
- Spacing: 8px grid. Section 128, entry 88, card padding 48, body measure 62ch. No dead gap
  wider than 96px anywhere.

## 6. Responsive

- **1024:** rail 96, body full; h1 72; current role 52; card padding 40; specimen 320px; the
  education rows keep their 2-column split; skills 2 columns.
- **768:** rail 48 (spine + nodes only; years move inside the entry header); h1 56; current
  role 44; previous 32; MBA 30; ink card stacks copy over specimen; education rows stack; BBA
  track full width; skills 2 columns; practical rail wraps to two rows.
- **375:** 20px gutter, no rail; the spine becomes a 2px line at the left gutter with 8px nodes;
  each entry opens with its own date bar above the title; h1 44; current role 32; body 16;
  buttons 44px; all instruments full width; specimen 200px tall; skills one column; no
  horizontal overflow at 320. The dates are never hidden.

## 7. Motion intent (build handles it; the still shows the resting state)

The spine draws top-to-bottom once (1.1s, power3.out); nodes illuminate in order. The ink card
rises 16px and fades once. The specimen frame draws its hairlines, then its tick row stamps.
The calls range's two bound ticks settle inward; the service-line ticks fade in sequence. The
BBA track draws from 0 to 69.6%. The seal rotates from −8° and stamps. Skills rows stagger by
40ms. Hover lifts an entry 2px and brightens its node. Reduced motion renders the final state
immediately; no content is hidden before script; GSAP is cleaned up on unmount; no pinning.

## 8. Honesty gates

- CGPA is `7.64`, no `/10`, no `76.4%`, no scale, no progress bar.
- BBA is `69.6%` on a real 0–100% track.
- Calls are a range `30 to 100+`, never a needle at one value, never an average.
- The gap Jan 2026 → Aug 2026 stays visible in the dates. Do not imply continuous employment.
- The seal is a decorative stamp, not a certificate reproduction. The diagrams are labelled
  illustrations of published duties, not measured analysis.
- No phone, email, photo, home address, company logo, fake chart, fake screenshot, testimonial,
  invented metric, years-of-experience claim, "verified", "progression" or "expert".
- Entry-level stays entry-level.

## 9. What Stitch must not do

- No horizontal career strip at the top; no proportional ruler that compresses 2020–2026.
- No right sidebar and no two-column body with a short right lane.
- No row of equal cards; no bordered panel around the whole page.
- No second dark surface; no dark theme page in the light concept.
- No chips/pills for service lines; no progress bar for CGPA; no dashboard gauges.
- No mono label on every element; no "OVVERLAPPING SPANS" jargon.
- No 512×512 texture, swatch, icon sheet or square asset.
- No invented facts, employers, dates, logos, grades or duties.
- No empty column taller than 96px.

## 10. Review protocol

Round 2 generates from this plan only. Candidates are full 1280 desktop stills rendered at
2560 wide. Each screenshot is downloaded to `C:\Users\Koushik\Desktop\experience-page-review-r2\`
and every PNG path is listed in the reply. No `src/` edit, no attachment, no winner. After the
owner chooses a file or screen, log the run in `docs/STITCH-RUNS.md` and implement.

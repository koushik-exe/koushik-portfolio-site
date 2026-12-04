# Home page redesign plan — “The Working Paper”

Status: proposal only. No source file changed.
Date: 2026-12-02.
Note: the visual constraints in this plan (no shadows, no gradients, no glow, no 3D, no animation)
were lifted by `DESIGN.md` 3.2 and 3.3 on 2026-12-03. Read it as a historical record of the Home 2.0
direction, not as a rule. Only the ranked rules in `DESIGN.md` 1.3.1 still bind: privacy 1,
honesty 2, accessibility and motion safety 3.
Authority, in order: `AGENTS.md`, `PROFILE.md`, `DESIGN.md`, this plan, design skills, library defaults.

---

## 1. What I inspected

- `PROFILE.md` (all facts and line numbers).
- `DESIGN.md` (sections 1–25, especially 1.3 design freedom, 2 colour, 3 type, 4 spacing, 5 layout, 6 motion, 13.5 metrics, 15.1 projects, 20 voice, 25 home).
- `src/app/(public)/page.tsx` and the four home components: `home-hero.tsx`, `identity-lockup.tsx`, `evidence-pair.tsx`, `closing-band.tsx`, plus `src/lib/identity.ts`, `profile.ts`, `skills.ts`, `projects.ts`, `data/projects.ts`.
- The rendered page in Chrome at 375×812, 1280×900, 1440×900 and 1920×1080, light and dark.
- The header, footer, `Button`, tokens in `globals.css`, and the `Reveal` motion primitive.
- `git log` and `docs/DESIGN-PLAN.md`: the Phase 11 bento board was built (E1, E2), then replaced on 2026-12-02 by the current “first-viewport” version. `DESIGN.md` §25 still describes the bento board, so the docs and the code are out of sync.

---

## 2. Verdict

The brand system is good. The home page is not.

Today `/` is a single, calm screen with a name, a role line, two recorded facts, one summary paragraph and one project. It looks like the first page of a report with the rest of the report missing. The problem is not the palette or the fonts. The problem is **density, hierarchy and proof**: a recruiter cannot see the skills, the second project, the current work, the education, the certification, the resume or the links without leaving the page.

The fix is not “more decoration”. It is a **complete editorial bento board**: the existing paper-and-ink system, a 12-column board of hairline cards, real pipeline diagrams, a toolkit, a record section and a strong closing card. Dense where facts belong together; open paper between sections. One memorable page, not a SaaS landing page.

---

## 3. The current page in words

### 1280 × 900, light

- Header: wordmark, `DATA ANALYST`, five nav links, availability line, theme toggle, solid Contact button.
- Hero: a 56px serif `Koushik C` at the left. Under it, `Junior Analyst at ObjectWays` at 24px, then a 22px serif target-roles line across two lines. To the right, two 13px mono lines: `Aug 2026 – Present` and `Karur, Tamil Nadu, India · on-site`. The right column ends there, leaving a large empty block beside the intro.
- A hairline. Below it, a 20px three-line summary on the left. On the right, `FileFlow` at 24px, a four-line paragraph, a mono meta line and a `Case study →` text link.
- About 200px of empty paper below the FileFlow block.
- Closing band: tiny mono relocation line at the left; outline `Contact` and solid `View projects` at the right.
- Footer on the same screen. The whole page fits in one viewport.

### 1920 × 1080, light

The same content in a 1200px container, with roughly 300px of empty paper between the FileFlow block and the closing band. The page reads as a document that stopped early.

### 375 × 812, light

Name, role, target roles, the two mono record lines, a hairline, the summary, two lowercase mono evidence lines, `FileFlow`, its paragraph, meta line and case-study link. The closing band begins below the fold and is cut off. The education/evidence line wraps in the middle of `2023–2025`. There are no cards, no skills, no experience, no education detail, no resume, no GitHub or LinkedIn in the body.

---

## 4. What works and must stay

1. The warm paper, near-black ink, navy and one signal blue. It reads as a business report, not a template.
2. Source Serif 4 for headings, Inter for reading, JetBrains Mono for labels and numbers.
3. Hairline rules, generous margins, tabular numerals, en dashes and curly quotes.
4. Honest copy: no invented metrics, clients, testimonials or “years of experience”.
5. Semantic HTML, one `h1`, skip link, visible focus ring, reduced-motion support, both themes.
6. The FileFlow paragraph is specific and credible. It is proof that a project card can work when it names real mechanics.
7. The header and footer are already clean and should not be redesigned.

The new page keeps this identity. It adds content and hierarchy, not a new skin.

---

## 5. Design flaws, ranked

| # | Flaw | Evidence | Why it hurts | Fix |
|---|---|---|---|---|
| 1 | Content coverage is far too thin | Only 1 of 3 projects, no skills, no experience detail, no education detail, no certification, no resume, no GitHub/LinkedIn in the body | A recruiter cannot verify the claims or see range | Add a complete board: identity + current + proof, 2 project cards + GitHub row, toolkit, record, contact |
| 2 | The page ends inside one viewport | 1280×900 and 1920×1080 screenshots show the footer on the first screen | It reads as unfinished; there is nothing to explore | Target ~3,000–3,400px at 1280 with 4–5 clear sections and a visible next-section hint above the fold |
| 3 | The value proposition is buried | The `h1` is only the name; the actual pitch is a 20px paragraph below the hairline | The first ten seconds do not say what Koushik does or what role he wants | Add a mono eyebrow, a serif statement at 32–36px, and a target-roles line near the top |
| 4 | The hero is visually unbalanced | Left: five text blocks. Right: two 13px mono lines. Large empty right block | The eye sees a missing column, not calm whitespace | Use the right column for a real “Current” card and a “Proof” ledger |
| 5 | No skills section | SQL, Excel, Python, PostgreSQL, n8n and Ollama appear only inside paragraphs | Recruiters scan for tools; the page hides its strongest keywords | Add a Toolkit section with grouped chips and a core-stack row |
| 6 | One project only | FileFlow is featured; n8n is on `/projects` but absent from home | The second, more recent automation project is invisible | Feature FileFlow and n8n as two cards with their real pipelines |
| 7 | No experience or education detail | Only two mono lines: dates and location | The MBA, CGPA, BBA, HDCA and ObjectWays work are not visible | Add a Record section: 2 roles, 2 degrees, 1 certification |
| 8 | No resume anywhere | A repository grep finds no `RESUME_URL` usage, although the env var is set and the docs claim a conditional CTA | Recruiters expect a PDF; the current page cannot provide one | Add `View resume (PDF)` as a tertiary home action and in the contact card, only when `RESUME_URL` is set |
| 9 | No body links to GitHub or LinkedIn | Social links exist only in the footer | The work is not verifiable | Add a “More on GitHub” row and the two links in the contact card |
| 10 | Mono lowercase evidence reads like a log | `rathinam global university, coimbatore · 2023–2025` is lowercased and 13px | It underplays the MBA and is hard to scan; dates wrap mid-range on mobile | Move education into a proper ruled Record block with normal case and tabular dates |
| 11 | Closing band has the wrong hierarchy | `Contact` is outline while `View projects` is solid | A recruiter’s main action is contact, not browsing | Make the closing card a single clear contact action; keep projects as a secondary link |
| 12 | No section rhythm or labels | Two hairlines on the whole page; no numbered sections | The page has no map and no pace | Add `01 / Selected work` style openers and alternate dense cards with open paper |
| 13 | No current-work context | Dates and location only | “What does he do all day?” is unanswered | Add a Current card with 2–3 short ObjectWays lines and a quality-loop diagram |
| 14 | Mobile closing band is cut and actions are weak | 375 screenshot ends mid-band | The mobile user gets no clear next action | Stack the contact card, full-width actions, 44px targets |
| 15 | Visual monotony | No cards, no diagrams, no chips, no large numbers | The page is text on paper; nothing carries the “data” identity | Use hairline cards, real pipeline diagrams, a proof ledger and chips |
| 16 | Duplicate contact paths with no priority | Header Contact, closing Contact, footer links | The page does not say what to do next | One primary path to `/contact`; header stays chrome; closing card is the destination |

Accessibility is not the main failure: the current page passes the basics. The problems are information architecture, density and visual hierarchy.

---

## 6. Content gaps against `PROFILE.md`

| Fact | In `PROFILE.md` | On the current home page | Proposed placement |
|---|---|---|---|
| Name, title | 8–9 | Yes | Identity card |
| Current role and dates | 10 | Dates and location only; role in a sentence | Current card |
| Location and relocation | 11 | Tiny closing line | Identity meta + contact card |
| Target roles | 12 | One 22px line | Eyebrow + contact card |
| GitHub, LinkedIn | 14 | Footer only | More-on-GitHub row + contact card |
| Summary | 19–24 | One paragraph | Identity card, shortened |
| SQL, PostgreSQL | 27 | No | Toolkit core + group |
| Python and its uses | 28 | Inside a mono evidence line | Toolkit core + group |
| Excel advanced, Sheets, cleaning, analysis | 29 | Excel only in mono | Toolkit core + group |
| Analytics, n8n, Ollama | 30 | No | Toolkit group |
| Tools (Word, PowerPoint, Canva) | 31 | No | Toolkit secondary row |
| Soft skills | 32 | No | Toolkit secondary row, or About only |
| Languages | 33 | No | Toolkit group |
| ObjectWays duties | 37–42 | No | Current card (2 lines) + Record |
| Altruist/Airtel duties | 45–49 | No | Record |
| 30–100+ calls/day | 46 | No | Proof ledger |
| 4 service lines | 48 | No | Proof ledger |
| FileFlow | 53–56 | Yes | Project card |
| n8n five stages | 57–62 | No | Project card |
| Portfolio website | 63–65 | No | `/projects` only; not a home feature |
| Additional Python practice | 66 | No | More-on-GitHub row |
| MBA, CGPA 7.64 | 69–70 | Lowercase mono line | Record |
| BBA, 69.6% | 71 | No | Record |
| HDCA, Advanced Excel/SQL/MS Office | 74–75 | No | Record |
| Resume | env `RESUME_URL` | No | Tertiary action + contact card |
| Blog posts | none published | No | Omit the section until a real post exists |
| Testimonials | none | No | Omit; page stays hidden |

---

## 7. Research: what is current, what we adopt, what we reject

### 7.1 Layout and style

2026 design writing consistently names two relevant patterns:

- **Bento grids**: asymmetric modular cards, each carrying one story, popularised by Apple and used by Linear and Vercel. The strength is scannability without a wall of bullets; the risk is a decorative mosaic with no hierarchy.
- **The editorial counter-aesthetic**: warm cream or paper grounds, serif headlines, monospaced metadata, hairline dividers, documentation-like information architecture. It is the reaction against gradient-heavy SaaS pages.

Sources: InspireFusion, “10 Web Design Trends for 2026”; Rewebly, “Website Design Trends 2026”; Studio Aurora, “Bento Grid Layouts: The 2026 Web Design Trend”; toimi.pro, “Web Design Trends: What’s Actually Working”.

What we adopt:

- A **bento board on the home page only**, built from hairline cards, not shadows.
- **Editorial density**: section numbers, mono labels, ruled rows, generous margins.
- **Real diagrams** of real pipelines instead of fake dashboards.
- **One strong surface** (navy) to close the page.

What we reject, and why:

| Trend | Why not |
|---|---|
| WebGL shaders, 3D objects | Wrong signal for an entry-level analyst; performance cost; `DESIGN.md` 1.3 |
| Kinetic or scroll-driven typography | Fights reading; reduced-motion risk; `DESIGN.md` 6.6 |
| Glassmorphism, gradients, glows | Already banned; they read as template/AI slop |
| Brutalism | Wrong audience; “unpolished” is the opposite of “careful analyst” |
| AI-personalised layouts | No real data or infra; not honest |
| Dark mode by default | Light is the primary reading surface; system default is already supported |
| Infinite card grids | A portfolio needs a clear sequence, not a mosaic |
| Fake dashboards or charts | `PROFILE` numbers are single facts, not a series; `DESIGN.md` 25.13 |

### 7.2 Colour psychology

The research is more nuanced than “blue means trust”. The useful findings:

- **Hue alone is weak.** Effects are context-dependent and interact with saturation and brightness (Elliot & Maier 2014; Kosova 2025 review).
- **Low saturation and high brightness** are associated with trust, competence, integrity and predictability on commercial sites (Pelet & Papadopoulou 2010; Kosova 2025).
- **Cool hues** are associated with calm and reliability; **deep, low-brightness blue** conveys gravitas, while **pale blue** feels friendlier (brand colour research summaries).
- Blue is the most common trust signal in finance, healthcare and enterprise software, but it can feel cold or distant if the whole page is blue.

What this means for Koushik:

1. Keep the **warm paper** `#FAFAF7`. It lowers glare, feels like a printed report and differentiates the site from blue-white SaaS pages.
2. Keep **near-black ink** for reading. Contrast is already 16.8:1.
3. Use **navy `#13213C`** for authority: primary buttons and exactly one contact surface. Not a full-page background.
4. Use **signal blue `#1D4ED8`** only for links, focus rings and the 4px availability square. Small areas keep it meaningful.
5. Use **teal and ochre** only for data/status, never as brand colours. Red stays for errors.
6. Do not rely on colour alone: the availability marker pairs a square with text; metrics pair a number with a label; diagrams pair nodes with names.
7. In dark mode, keep the same hierarchy with `#0D1016`, `#ECEDEF` and `#9DBBFF`. The navy contact card inverts to a light “paper” card; that is deliberate and must be checked for contrast.

This is consistent with `DESIGN.md` 2.8, which already cites Valdez and Mehrabian, Elliot, Lindgaard, Fogg, Cyr and Birch. The new page does not introduce a new palette.

### 7.3 Recruiter behaviour

Career guides for data analysts converge on the same short list:

- Say the specialism immediately.
- Show 3–4 projects with a business question, method and outcome.
- Put a resume link and contact path in obvious places.
- Make the mobile experience trustworthy.
- Show range: SQL, spreadsheet work, Python/automation, dashboards.

The current home page fails the first, third and fifth points. The plan fixes them with the identity card, the toolkit, two case-study cards, the record and the contact card.

Sources: DataVix, “Data Analyst Portfolio Guide (2026)”; Foliox, “Data Analyst Portfolio Examples”; MySeera, “Data Analyst Portfolio: How to Build One in 6 Steps”.

---

## 8. Direction: “The Working Paper”

One line: **an analyst’s working paper, opened on the desk.**

The page should feel like a well-made analytical brief: a cover with the person and the current assignment, evidence in numbered sections, ruled tables, real workflow diagrams and a clear sign-off. It is calm, dense and legible. It is not a dashboard, a SaaS landing page or a design experiment.

### 8.1 Five principles

1. **Facts first, decoration last.** Every element carries a fact from `PROFILE.md` or a real route. No lorem, no fake charts, no decorative numbers.
2. **Dense then open.** Cards group facts that belong together. Between groups, open paper and a hairline give the eye rest. Never box every paragraph.
3. **One spine, two rhythms.** Sections share the 12-column spine. The hero board and the project pair are dense; the section openers and the record rows are open.
4. **Show the work.** Pipeline diagrams and ruled tables are the visual identity. They are information design, not ornament.
5. **One strong close.** A single navy contact card ends the page. It is the only large filled surface on the site.

### 8.2 What the page is not

- Not a dashboard: no charts, no KPIs pretending to be a product.
- Not a terminal: the earlier terminal card was a costume; a “Current” card with real work is stronger.
- Not a photo portfolio: there is no professional portrait in `PROFILE.md`; do not use stock imagery.
- Not infinite: four sections and a close. Length comes from substance, not repetition.

---

## 9. Design system changes to approve

These are the only changes to `DESIGN.md`. Everything else stays.

### 9.1 Layout

- Home board: 1 column below 768px, 2 columns at 768px, 12 columns at 1280px.
- Spans: 5, 6, 7, 12 only (plus 4 inside the proof ledger).
- Gap: 16px at 375, 24px at 1280.
- Hero board at 1280: identity 7 (two rows), current 5 (row 1), proof 5 (row 2).
- Projects: FileFlow 6, n8n 6. GitHub row 12.
- Toolkit 12. Record: experience 7, education 5. Contact 12.
- Section padding: 96px mobile, 128px desktop. Home hero top padding: 40px mobile, 64px desktop (down from 96/144, so the board starts sooner and the page feels denser).
- Section openers: `01 / Selected work` in the margin; heading and intro in the content column; full-width hairline above.

### 9.2 Card primitive

`BentoCard`:

- `bg-card`, 1px `border-border`, `rounded-2xl`, padding 20/24/28.
- No shadow, no ring, no gradient, no opacity fill in the original brief. All are allowed from 3.3.
- One level of nesting only.
- A linked card is one `a` with one accessible name and one focus ring; no nested links.
- Hover on a linked card: border moves to `--muted-foreground` and the title to `--link`, 200ms. Lift, scale, shadow and tilt are allowed from 3.3.
- Cards stretch to the row; no fixed heights.

### 9.3 The one ink surface

Allow **one** `--primary` surface on `/`: the contact card.

- Light: navy card, paper text.
- Dark: near-white card, near-black text (the tokens invert).
- Inside the card, focus rings use `--primary-foreground` so they stay visible. Add a `.surface-ink { --ring: var(--primary-foreground); }` utility and record it in `DESIGN.md` 21.1.
- No other card may use a fill other than `--card`.

### 9.4 Type additions

| Style | Desktop | Mobile | Use |
|---|---|---|---|
| Home statement | 36px | 30px | One serif sentence under the name |
| Card title | 30px | 24px | Project and section cards |
| Metric | 40px | 32px | Proof ledger numbers, mono tabular |
| Diagram label | 11px | 11px | Pipeline node names, mono uppercase |

The existing h1 stays 40/48/56. No new families.

### 9.5 Chips

- 28px high, mono 11–12px, 1px `--border`, transparent fill, `rounded-md`, 10px horizontal padding, wrapping.
- Non-interactive. This is the existing §25.8 exception; keep it.
- Qualifiers only: `Excel advanced`, `English professional working`, `Tamil native`.

### 9.6 Diagrams

- CSS or inline SVG; 1px strokes; nodes use `--card` fill and `--border`; active/step numbers use `--link`; labels `--muted-foreground`.
- No fills beyond tokens, no gradients, no glow, no animation in the original brief. Gradients, glow
  and animation are allowed from `DESIGN.md` 3.2 and 3.3; the diagram just has to stay readable.
- Each diagram has a text equivalent: either the same stages appear as a list, or an `sr-only` description. The diagram is `aria-hidden` when the list is present.
- Diagrams used: FileFlow 4-step flow, n8n 5-stage pipeline, ObjectWays quality loop. Charts are
  allowed from 3.3.

### 9.7 Motion

- The original brief allowed `Reveal` only. From `DESIGN.md` 3.2 and 3.3 any animation is allowed,
  including GSAP, parallax, typing and count-ups.
- Reduced motion and no-JS render the final state.

### 9.8 Actions

- Hero: `View projects` (primary), `Contact` (secondary), `View resume (PDF)` (tertiary, only when `RESUME_URL` is set).
- Contact card: `Contact me` (light button on navy), `View resume (PDF)` (light text link, conditional), GitHub and LinkedIn (light text links with arrows).
- One primary per section; the header Contact is chrome and does not count.
- No email or phone anywhere. No `mailto:`.

---

## 10. Home page blueprint

### 10.1 Section order

1. Hero board: identity, current, proof.
2. `01 / Selected work`: FileFlow, n8n, GitHub row.
3. `02 / Toolkit`: core stack, groups, languages, tools.
4. `03 / Record`: experience, education, certification.
5. `04 / Contact`: navy card.
6. Footer (unchanged).

No blog section until a published post exists. No testimonials.

### 10.2 Hero board

**Identity card (7 columns, 2 rows):**

- Eyebrow, mono 11px, 0.16em: `Open to entry-level Data / Business / MIS Analyst roles` with a 4px `--link` square.
- `h1` `Koushik C`, 56px serif.
- Statement, serif 36px: `I turn raw data into clear business insight.`
- Summary, 18px, max 62ch: `Junior Analyst at ObjectWays in Karur, working on AI data annotation and quality for egocentric image and video and NLP text projects. MBA graduate specializing in Business Analytics, skilled in SQL, Python and Microsoft Excel.`
- Actions: `View projects` primary, `Contact` secondary, `View resume (PDF)` tertiary.
- Meta row, mono 11px, divided by 1px rules: `Karur, Tamil Nadu, India` / `Open to relocate: Chennai, Bengaluru, Coimbatore` / `English, Tamil`.

**Current card (5 columns):**

- Label `Currently`.
- `Junior Analyst` / `ObjectWays · Karur (on-site)` / `Aug 2026 – Present`.
- Three short lines from lines 37–42:
  - `Annotate and review egocentric image and video data and NLP text for AI training.`
  - `Run quality checks and keep accuracy and consistency high.`
  - `Work to daily quality and productivity targets with the team.`
- A 4-node quality loop: `annotate` → `review` → `correct` → `report`, with a note `How the work runs` (derived; approve).
- Quiet link `Experience →`.

**Proof ledger (5 columns):**

A 2×2 ruled ledger, mono numbers 40px, labels 11px:

| Number | Label | Source |
|---|---|---|
| `5` | stages in the n8n automation pipeline | line 61 |
| `30–100+` | inbound calls a day at Airtel | line 46 |
| `4` | service lines handled | line 48 |
| `7.64` | MBA CGPA, Business Analytics | line 70 |

No arrows, no trend lines, no count-up. Each number has a plain label.

At 768: identity full width; current and proof side by side. At 375: identity, current, proof, stacked; statement 30px; actions wrap; meta rows stack.

### 10.3 Section 01 — Selected work

- Opener: `01 / Selected work`, heading `Selected projects`, intro `Personal projects, not client work. Each case study covers the problem, the approach, the tools and what I learned.`
- **FileFlow card (6 columns):**
  - Index `01`, meta `Python · personal project`.
  - Title `FileFlow`.
  - Summary verbatim from lines 53–56.
  - Diagram: `scan` → `organize` → `verify` → `report`; label `Two-phase organize-and-verify`.
  - Detail line: `SHA-256 duplicate detection · EXIF metadata`.
  - Link `Read the FileFlow case study →` (one anchor for the whole card).
- **n8n card (6 columns):**
  - Index `02`, meta `n8n · Ollama · Google Sheets · personal project`.
  - Title `n8n AI Career Platform v2`.
  - Summary verbatim from lines 57–62.
  - Diagram: `search parameters` → `job parsing` → `deduplication` → `AI match scoring` → `Google Sheets logging`; label `Five-stage pipeline`.
  - Link `Read the n8n case study →`.
- **GitHub row (12 columns, slim):**
  - `More on GitHub` / `Additional Python practice projects` / `github.com/koushik-exe ↗`.
  - 44px target, external arrow, `rel="noopener noreferrer"`.

At 768: FileFlow and n8n side by side, GitHub full. At 375: stacked, diagrams become vertical lists with numbered squares.

### 10.4 Section 02 — Toolkit

- Opener `02 / Toolkit`, heading `The analyst stack`, intro `Tools I use for querying, cleaning, automating and explaining data.`
- Core row, four large mono names with qualifiers:
  - `SQL`
  - `Excel` / `advanced`
  - `Python` / `scripting, automation, file handling`
  - `PostgreSQL`
- Groups of chips:
  - Databases and querying: SQL, PostgreSQL
  - Programming: Python
  - Data and spreadsheets: Microsoft Excel (advanced), Google Sheets, data cleaning, data analysis
  - Analytics and automation: business analytics, n8n (workflow automation), Ollama (local LLMs)
  - Languages: English (professional working), Tamil (native)
- Secondary ruled row: Tools: MS Word, MS PowerPoint, Canva. Soft skills: communication, problem solving, critical thinking, adaptability, time management.
- Quiet link `Full skills inventory → /about#skills`.

At 768: core row 2×2; groups 2 columns. At 375: all stacked; chips wrap.

### 10.5 Section 03 — Record

- Opener `03 / Record`, heading `Work and study`, intro `Two roles, two degrees and one certification, newest first.`
- Experience (7 columns), ruled rows:
  - `Aug 2026 – Present` / `Junior Analyst` / `ObjectWays · Karur (on-site)` / `AI data annotation and quality for egocentric image and video and NLP text projects.`
  - `Aug 2025 – Jan 2026` / `Business Associate` / `Altruist Technologies · Client: Airtel, Bengaluru (on-site)` / `Supported Airtel Black across postpaid, prepaid, DTH and Wi-Fi, handling 30 to 100+ calls a day.`
  - Quiet link `Full experience →`.
- Education and certification (5 columns), ruled rows:
  - `2023–2025` / `MBA, Business Analytics` / `Rathinam Global University, Coimbatore` / `CGPA 7.64. Marketing (secondary).`
  - `2020–2023` / `BBA` / `Valluvar College of Science and Management, Karur` / `69.6%`
  - `2021` / `Honor Diploma in Computer Application (HDCA)` / `Computer Software College` / `Advanced Excel, SQL, MS Office`

At 768: experience and education side by side. At 375: experience first, then education; dates above titles.

### 10.6 Section 04 — Contact

- Opener `04 / Contact` in light text on the navy card.
- Heading `Hiring for an analyst role?` serif 36–40px.
- Line: `I’m open to entry-level Data Analyst, Business Analyst and MIS Analyst roles in Chennai, Bengaluru or Coimbatore. Based in Karur, Tamil Nadu.`
- Actions: `Contact me` (light solid button), `View resume (PDF)` (light text link, conditional).
- Links: `GitHub ↗`, `LinkedIn ↗`.
- No email, no phone, no `mailto:`.
- A 1px light rule separates the heading from the actions.

At 768: heading and actions in two columns. At 375: stacked, full-width button.

### 10.7 What the page looks like at 1280 and 375

**1280:** The first screen is a 12-column board: a tall identity card on the left, a Current card on the top right and a 2×2 Proof ledger under it. The board has hairline borders, white cards on warm paper, serif titles and small mono labels. Below the board, a full-width rule and `01 / Selected work`; two project cards side by side, each with a numbered pipeline; a slim GitHub row. Then `02 / Toolkit` with four large stack names and groups of chips. Then `03 / Record` with two ruled columns. Then a navy contact card that fills the width. The page is roughly 3,000–3,400px tall and has a clear rhythm: dense, open, dense, open, dark close.

**375:** One column. The identity card first, with the statement at 30px and three actions that wrap. Then Current, Proof (2×2 small), the two project cards with vertical pipelines, the GitHub row, the toolkit, the record, and the navy contact card with full-width actions. Nothing overflows; dates and chips wrap cleanly; every target is 44px.

---

## 11. Content inventory

Every string below traces to `PROFILE.md`. Derived strings are marked.

| String | Source | Kind |
|---|---|---|
| `Koushik C` | 8 | verbatim |
| `Data Analyst \| SQL, Excel & Python \| MBA in Business Analytics` | 9 | verbatim |
| `Junior Analyst at ObjectWays` | 10 | derived |
| `Aug 2026 – Present` | 10 | verbatim |
| `Karur, Tamil Nadu, India` | 11 | verbatim |
| `Open to relocate: Chennai, Bengaluru, Coimbatore` | 11 | verbatim |
| `Open to entry-level Data / Business / MIS Analyst roles` | 12 | derived |
| `github.com/koushik-exe`, `linkedin.com/in/koushik-c-data-analyst` | 14 | verbatim |
| Summary sentences | 19–24 | verbatim |
| `I turn raw data into clear business insight.` | 20–22 | derived |
| Skill names and qualifiers | 27–33 | verbatim |
| ObjectWays role, dates, duties | 36–42 | verbatim |
| Altruist role, dates, duties | 44–49 | verbatim |
| `30 to 100+` calls, `4` service lines | 46, 48 | verbatim |
| FileFlow phrases | 53–56 | verbatim |
| n8n summary and five stage names | 57–62 | verbatim |
| Additional Python practice | 66 | verbatim |
| MBA, CGPA 7.64, Marketing secondary | 69–70 | verbatim |
| BBA, 69.6% | 71 | verbatim |
| HDCA, Advanced Excel/SQL/MS Office | 74–75 | verbatim |
| `annotate → review → correct → report` | 37–42 | derived; approve |
| `scan → organize → verify → report` | 54–56 | derived; approve |

No invented employers, metrics, clients, awards, testimonials or dates. No email or phone. No “3+ years”. No “data-driven” or other banned words.

---

## 12. Component and file plan

New or rewritten under `src/components/home/`:

- `bento-card.tsx` — the hairline card primitive.
- `bento-board.tsx` — the 12/2/1 column grid.
- `section-opener.tsx` — number, label, heading, intro.
- `identity-card.tsx` — eyebrow, h1, statement, summary, actions, meta.
- `current-card.tsx` — current role, three lines, quality loop, link.
- `proof-ledger.tsx` — 2×2 real facts.
- `selected-work.tsx` — section wrapper.
- `project-card.tsx` — one anchor, index, title, summary, tags, diagram, link.
- `pipeline.tsx` — horizontal/vertical numbered stages, CSS/SVG.
- `toolkit-card.tsx` — core row, chips, secondary rows.
- `record-card.tsx` — experience and education columns.
- `contact-card.tsx` — the navy close.
- `more-on-github.tsx` — the slim GitHub row.

Data and copy:

- `src/lib/identity.ts` — replace the current exports with the new home copy, still importing from `profile.ts` and `site.ts` where possible.
- `src/lib/skills.ts` — add `home: true` to Languages; keep Tools and Soft skills for the secondary row.
- `src/lib/profile.ts` — no change unless short one-line summaries are added; prefer deriving in the component.
- `src/app/(public)/page.tsx` — compose the board and sections; keep JSON-LD and metadata.

Docs:

- `DESIGN.md` — rewrite §25; update 1.3, 2.6, 3.2, 4.3, 5.3, 5.9, 6.5, 8.5, 13.5, 15.1, 19.3, 21 and 21.1; changelog 2.9.
- `docs/TODO.md` — mark the old Phase 11 items superseded; add the new H1–H6 checklist.
- `docs/STATUS.md` — update after the build, not in this step.
- `docs/HOME-REDESIGN-PLAN.md` — this file.

No new packages. No new fonts. No new colours. No global Button variant changes.

---

## 13. Build phases

One phase per session. Stop for review after each.

### H0 — Docs and design-system sync

- Rewrite `DESIGN.md` §25 for the Working Paper board.
- Record every changed value in §21 and §21.1.
- Update `docs/TODO.md` and `docs/STATUS.md` status lines.
- No `src/` change.
- Gate: docs agree with this plan; `npx tsc --noEmit` and `npm run lint` still pass.

### H1 — Board and hero

- Build `BentoCard`, `BentoBoard`, `SectionOpener`, `IdentityCard`, `CurrentCard`, `ProofLedger`.
- Compose the hero board only; the rest of the page can keep the old sections temporarily.
- Gate: one `h1`; every string traces to `PROFILE.md`; no hard-coded hex (the original no-shadow/no-gradient gate is lifted); board complete with JS off; 375/768/1280 described.

### H2 — Selected work

- Build `SelectedWork`, `ProjectCard`, `Pipeline`, `MoreOnGithub`.
- Feature FileFlow and n8n from `getFeaturedProjects()`; the GitHub row is static.
- Gate: two cards + one row; every stage name verbatim; no fake chart; one anchor per card; no 404.

### H3 — Toolkit and Record

- Build `ToolkitCard` and `RecordCard`.
- Add Languages to `homeSkillGroups`; keep Tools and Soft skills secondary.
- Gate: chips non-interactive; only the three approved qualifiers; dates en dashes; tabular numerals.

### H4 — Contact and actions

- Build `ContactCard`; add the conditional resume action; wire the header CTA as-is.
- Gate: no email/mailto/phone; one primary per section; 44px targets; focus rings visible on navy.

### H5 — Motion, responsive and accessibility

- Add `Reveal` to section blocks only; no GSAP.
- Pass 320/375/768/1280/1920, both themes, keyboard, reduced motion, 200% zoom.
- Gate: no layout shift; no hidden content before hydration; at most 3 concurrent reveals.

### H6 — Verification and review

- `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`.
- Manual Lighthouse on the deployed URL (or local production build) against `DESIGN.md` 19.2.
- Describe the page in words at 375 and 1280.
- No commit. Koushik commits after review.

---

## 14. Verification checklist

- [ ] Every fact traces to `PROFILE.md`; derived strings are marked and approved.
- [ ] No invented metrics, clients, testimonials, awards or dates.
- [ ] No email, phone or `mailto:`.
- [ ] One `h1`; heading order; landmarks; skip link.
- [ ] Focus visible on paper and on the navy card.
- [ ] 44px targets; no overflow at 320; no hidden content at 200% zoom.
- [ ] Both themes checked; contrast re-measured for the navy card.
- [ ] Reduced motion and no-JS show the final state.
- [ ] No fake chart; any shadow, ring, gradient, glass, glow, 3D, parallax or tilt is allowed from 3.3.
- [ ] Reduced-motion path present; GSAP is optional and concurrency is no longer capped at 3.
- [ ] `tsc`, lint, tests and build pass.
- [ ] Lighthouse: performance 90+, accessibility 100, LCP < 2.5s, CLS < 0.1.
- [ ] 320/375/768/1280/1920 described in words.

---

## 15. Decisions I need from you

1. **Direction.** Approve “The Working Paper” (editorial bento, warm paper, hairline cards, one navy close), or choose a darker data-room direction.
2. **Navy contact card.** Allow one solid navy surface on `/` (the contact card). This needs a `DESIGN.md` exception. Recommended: yes.
3. **Proof ledger.** Show four real facts (`5` stages, `30–100+` calls/day, `4` service lines, `7.64` CGPA) with honest labels. Recommended: yes. If the Airtel volume feels off-topic, replace it with `2021` / HDCA.
4. **Resume.** Confirm `RESUME_URL` points to a current PDF. If not, the action stays hidden. Recommended: add it to the hero and the contact card.
5. **Current card's quality loop.** Approve `annotate → review → correct → report` as a derived summary of the ObjectWays duties. If you prefer only verbatim text, the card uses the three bullet lines without the diagram.
6. **Project diagrams.** Approve the FileFlow 4-step and n8n 5-stage diagrams as information design. Recommended: yes.
7. **Third project.** Keep the home page to FileFlow + n8n (analyst-relevant) and send the portfolio website to `/projects` only. Recommended: yes.
8. **Blog section.** Omit until a real post exists, or show an honest “No posts yet” card. Recommended: omit.
9. **Statement.** Approve `I turn raw data into clear business insight.` as a derived line from `PROFILE.md` 20–22.
10. **Portrait.** There is no photo in `PROFILE.md`. Do you want to add a professional headshot to About only (not the home hero)? Recommended: no for now.

---

## 16. Non-goals

- No new brand, fonts, colours, icon library or packages.
- No fake dashboard, chart, count-up or terminal.
- No testimonials, client logos or invented outcomes.
- No stock photography, device mockups or AI-generated portraits.
- No scroll-jacking, parallax, WebGL, 3D, glassmorphism, gradients or shadows.
- No email address or phone number anywhere.
- No changes to inner pages in this phase; the home page is the only page that gets the board.

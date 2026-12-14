# /experience — design review plan (2026-12-14)

Before consulting Stitch. The mock is judged against this plan, not the other way round.
This is a design review, not an implementation step: no `src/` change, no screen attached,
no winner chosen.

## 1. The job

A recruiter or hiring manager opens `/experience` from the nav or from the home "Record"
section. In one short scroll they must get the complete, honest career record: the current
role and its duties first, the previous role, the two degrees, the certification, the
analyst skills, and the resume action. They should come away thinking "entry-level, careful
with detail, has real work experience and an MBA in Business Analytics". The page is the
detail view of the home record, not a second home page.

One `h1` ("Experience"). The page must not present Koushik as anything more senior than a
Junior Analyst. It is a resume view, not a sales page.

## 2. Content (only PROFILE.md / `src/lib/profile.ts`)

- Eyebrow label: `Experience`; h1: `Experience`.
- Intro: "Two roles, newest first: AI data annotation and quality at ObjectWays, then
  customer support for Airtel at Altruist Technologies." (current page copy)
- Summary: "Junior Analyst at ObjectWays, Karur, working on AI data annotation and quality
  for egocentric (first-person image and video) and NLP text projects. MBA graduate
  specializing in Business Analytics, skilled in SQL, Python and Microsoft Excel for
  turning raw data into business insights." (PROFILE.md summary, exact facts)
- Practical row: Based in Karur, Tamil Nadu, India; Open to relocate: Chennai, Bengaluru,
  Coimbatore; Languages: English (professional working), Tamil (native).
- Experience 01 — Aug 2026 – Present; Junior Analyst; ObjectWays · Karur (on-site); three
  bullets exactly as `src/lib/profile.ts`: annotate and review egocentric image and video
  data and NLP text data for AI training projects; run quality checks and keep accuracy
  and consistency high; work to daily quality and productivity targets and coordinate
  with the team to meet project deadlines.
- Experience 02 — Aug 2025 – Jan 2026; Business Associate; Altruist Technologies Pvt. Ltd.
  · Client: Airtel, Bengaluru (on-site); three bullets: 30 to 100+ inbound calls a day;
  four service lines postpaid, prepaid, DTH and Wi-Fi/broadband; trained on email support
  before voice, strengthening communication, active listening and problem solving under
  pressure.
- Education 01 — 2023–2025; MBA, Business Analytics; Rathinam Global University,
  Coimbatore; CGPA 7.64; Marketing (secondary).
- Education 02 — 2020–2023; BBA; Valluvar College of Science and Management, Karur; 69.6%.
- Certification — 2021; Honor Diploma in Computer Application (HDCA); Computer Software
  College; Advanced Excel, SQL and MS Office.
- Skills: Databases and querying (SQL, PostgreSQL); Programming (Python — scripting,
  automation, file handling); Data and spreadsheets (Microsoft Excel advanced, Google
  Sheets, data cleaning, data analysis); Analytics and automation (business analytics,
  workflow automation with n8n, local LLMs with Ollama); Tools (MS Word, MS PowerPoint,
  Canva); Soft skills (communication, problem solving, critical thinking, adaptability,
  time management); Languages (English professional working, Tamil native).
- Actions: Download resume (renders only when `RESUME_URL` is set), Contact, View projects.
  The download is an affordance, not a claim that a PDF exists in the repo.

## 3. Honesty constraints

- CGPA is 7.64 with no scale: never print "/10", "76.4%" or a marker on an unlabelled
  scale. BBA is 69.6% and may use a 0–100% track.
- The calls figure is a range 30 to 100+, never a needle parked on an invented value.
- The 2020–2026 career ruler must show the real spans and the honest gap between Jan 2026
  and Aug 2026. Do not smooth it into one continuous bar. The 2021 certification is a tick,
  not a degree.
- No phone, email, home address, photo, fake company logo, fake certificate, fake
  screenshot, fake chart, invented metric, testimonial, years-of-experience claim or
  "senior" phrasing.
- Duty diagrams (egocentric frame with bounding boxes, text-token lines, QA ticks, call
  wave, service segments) are labelled as illustration (`Fig. 01 · Duty illustration`)
  because they illustrate published duties and are not measured analysis.
- Design labels such as `01 / Experience`, `02 / Education`, `03 / Skills`,
  `Career record`, `2020–2026`, `Two roles`, `Two degrees`, `One certification` restate
  facts and are allowed. `Verified`, `Progression`, `Expert` and invented annotation
  jargon are not.

## 4. Visual language

The current site: warm paper field (`#f4f0e6`, pale blue side bands `#e3eaf5`, ivory
`#fbf8f1`), Source Serif 4 display, Inter reading text, JetBrains Mono labels, 1px
hairlines `#e2e0d8`, ink `#17191e`, navy `#13213c`, signal blue `#1d4ed8`, brass `#a16207`,
teal `#0e7490`, graphite `#565a63`; 8px spacing grid, 6–18px radii, calm editorial density.
Siblings to match: "At a glance" (navy identity block + evidence cluster) and "The Analyst
Stack" (editorial instrument cards). New work may use any visual idea, but the facts and
the accessibility gates still bind.

The page should carry real visual instruments, not only text: a career ruler, icon
medallions per role and degree, duty illustrations, a calls range bar, service-line
segments, a BBA score track, a certification seal, a skills reference index, ruler ticks,
registration marks, crosshairs, section indices, a vertical spine, and one ink plate for
the current role. Every instrument must restate a published fact.

## 5. Behaviour by width

- **1280:** page header with mono `Experience` in the left margin, serif h1, intro and
  resume action in the content column. A full-width career ruler under the header. Then a
  7/5 split: experience left (current role as the dominant navy ink plate with duty
  illustration; previous role as a paper row with brass hairline, calls range and service
  segments); education + certification right as a ruled ledger. Skills below as a ruled
  matrix; a closing CTA row. Optional slim sticky section index in the left margin.
- **768:** single column; the career ruler keeps its year labels at a tighter interval;
  role rows stack duties above their instruments; education becomes a two-column ledger
  with the certification full width; skills rows keep their label/value split; no overflow.
- **375:** single column, 20px gutter; horizontal ruler hides and each role carries its own
  date bar (no fact lost); dates above titles; role titles at least 20px; body at least
  15px; icon medallions at least 28px; instruments wrap beneath the copy; resume/contact
  actions keep 44px targets; no horizontal overflow at 320.

## 6. Motion intent (the build handles it; show the resting state)

The ruler and ticks read as freshly drawn; role bands read as swept from their start
edges; the ink plate reads as risen once; QA ticks read as stamped; the call range draws;
service segments fill in sequence; the BBA track draws; the seal rotates in and stamps;
sections stagger by 60ms; one slow sheen. Hover lifts a role row and brightens its spine.
Reduced motion renders the final state immediately and no content is hidden before script.

## 7. Review protocol

Five directions at 1280, light theme except one dark-native direction, one flat still each.
Screenshots go to `C:\Users\Koushik\Desktop\experience-page-review-r1\` and every PNG path
is listed in the reply. No `src/` edit, no attachment, no winner. The owner chooses a file
or screen; only then is the run logged as adopted and implemented.

# QA scripts

These are the manual Playwright checks and screenshot captures for the
portfolio. They are not wired into `npm test` or the build.

## Commands

Run from the repository root:

```powershell
node scripts/qa/check-contact.mjs
node scripts/qa/check-experience.mjs
node scripts/qa/check-toolkit.mjs
node scripts/qa/check-agent-gate.mjs
node scripts/qa/check-agent-relay.mjs
node scripts/qa/check-context-meter.mjs
node scripts/qa/check-rewrite-diff.mjs
node scripts/qa/check-animated-content.mjs
node scripts/qa/shots-contact.mjs
node scripts/qa/shots-experience.mjs
node scripts/qa/shots-lanyard.mjs
```

The scripts resolve imports and the repository root from their own file
locations, so they can also be invoked from any other directory using an
absolute script path and a configured base URL:

```powershell
$env:QA_BASE_URL = "http://localhost:3001"
node C:\path\to\portfolio\scripts\qa\shots-contact.mjs
```

All scripts expect a running local server. The public pages render the site
layout, which reads the database for navigation data, so use a local or test
database — never production.

## Screenshot output

Screenshots go to the operating system temp directory by default:

```text
<os-temp>/koushik-portfolio-qa/<suite>/
```

Set `QA_OUT_DIR` to an absolute base directory; the suite name is appended:

```powershell
$env:QA_OUT_DIR = "D:\qa-screenshots"
node scripts/qa/shots-contact.mjs
```

The resolved absolute path is printed when the script starts. Output inside the
repository is refused, including `docs/stitch-review/`; never commit generated
screenshots.

Suites and current output counts:

| Script                  | Suite             | PNGs |
| ----------------------- | ----------------- | ---: |
| `shots-contact.mjs`     | `contact`         |   10 |
| `shots-experience.mjs`  | `experience`      |    9 |
| `shots-lanyard.mjs`     | `lanyard`         |   31 |
| `shots-admin-new-post.mjs` | `admin-new-post` | 11 |
| `shots-admin-status.mjs` | `admin-status`   | 10 default, 12 with mutation opt-in |
| `shots-admin-testimonials.mjs` | `admin-testimonials` | 11 |

## Public checks (safe against a local/test server)

- `check-contact.mjs` — `/contact` client interaction checks.
- `check-experience.mjs` — `/experience` responsive/theme audit; asserts
  overflow, headings, email-leak, filter target size and focus outline and
  exits non-zero on failure.
- `check-agent-gate.mjs` — AgentGate concept prompts on
  `/projects/n8n-ai-career-platform` and `/projects/fileflow`: both themes ×
  320/375/768/1280 layout, overflow, reserved slot height and caption
  stability, text contrast, scope toggle, allow/deny/undo receipts, focus
  move and outline, keyboard scope switch, reduced motion and no-JS HTML;
  exits non-zero on failure.
- `check-agent-relay.mjs` — `/` Home Toolkit workflow relay (AgentRelay): both
  themes × 320/375/768/1024/1280 layout, stacked/horizontal container modes,
  text clipping, contrast, radio-group/keyboard/roving tabindex, focus ring,
  selection + WAAPI pulse, auto-play cycle, Play/Pause control with hover and
  keyboard-focus pausing, reduced motion and live preference change, no-JS
  HTML/layout, caption stability and console errors (328 assertions); exits
  non-zero on failure.
- `check-context-meter.mjs` — `/projects/n8n-ai-career-platform` concept
  context-budget band (adapted React Bits ContextMeter, 228 assertions): both
  themes × 320/375/768/1024/1280 layout, overflow, caption-under-card gap and
  column reservation (expanded height reserved on the wrapper holding meter
  and caption) with caption/column/below-content stability across
  collapse/reopen, SSR/no-JS at 320/375/1280 and raw HTML, default-open state,
  hover/focus/pin breakdown, Escape focus return, keyboard focus rings, 44px
  targets, AA contrast, reduced motion (including live preference change) and
  console/hydration errors; screenshots go to OS temp only
  (`koushik-portfolio-qa/context-meter`); exits non-zero on failure.
- `check-rewrite-diff.mjs` — `/projects/n8n-ai-career-platform` concept
  keyword-review band (adapted React Bits RewriteDiff, 335 assertions): both
  themes × 320/375/768/1024/1280 layout and reserved slot/caption stability,
  SSR/no-JS copy, roving-tabindex keyboard editing (arrows, Accept/Reject,
  Undo and completion), focus-visible rings, target sizes, AA contrast,
  reduced motion including live preference change, honesty copy and console
  errors; screenshots go to OS temp only (`koushik-portfolio-qa/rewrite-diff`);
  exits non-zero on failure.
- `check-animated-content.mjs` — whole-portfolio adapted React Bits
  AnimatedContent scroll-reveal audit (256 assertions): `/`, `/about`,
  `/projects`, `/projects/fileflow`, `/projects/n8n-ai-career-platform`, `/blog`
  and `/experience`; both themes at 375/768/1280 plus 320 overflow, raw HTML
  and no-JS visibility, per-card/per-row below-fold arming only on load,
  re-arming and replay on re-entry from below and above, scroll settle and
  inline-style cleanup (including staggered list children and wipe masks),
  reduced motion on load and live preference change, focusin immediate reveal
  with no delay/animation and no scroll, sequential all-wrapper reveal with
  CLS < 0.1, console/hydration errors; exits non-zero on failure. The shared
  scheduler's concurrent-animation cap is unit-tested in
  `src/components/motion/reveal-budget.test.ts`.
- `check-toolkit.mjs` — `/` Home Toolkit MagicBento audit (90 assertions):
  both themes × 375/768/1280 columns, overflow, exact card copy, honesty scan,
  theme surfaces and AA contrast, hover hotspot alignment, reduced-motion
  freeze, no-JS HTML/layout, keyboard, CLS and console errors; exits non-zero
  on failure.
- `shots-contact.mjs` — `/contact` screenshots across themes and widths.
- `shots-experience.mjs` — `/experience` screenshots and interaction states.
- `shots-lanyard.mjs` — home 3D lanyard stage, top ribbon clamp/header-rule
  crop and D-carabiner hanger close-up at 375, 768 and 1280 in both themes,
  plus reduced-motion 3D captures at 1280. Also forces the no-WebGL path to
  capture the static fallback (stage and top crop) at 1280 and 375 in both
  themes plus reduced motion (`fallback-*`), asserting the canvas is absent,
  the static ribbon clamp is present at its breakpoint size and stays still,
  and no horizontal overflow occurs. Uses software WebGL (SwiftShader),
  asserts the canvas mounts, the static underlay is removed after the first
  textured frame, and no console/page errors occur (local
  `/_vercel/insights/script.js` 404 aside); exits non-zero on failure.

## Admin scripts — do not run against production or shared data

The three admin scripts forge a local admin session from `AUTH_SECRET` and
`ADMIN_GITHUB_ID` in the environment, with repository-root `.env` loaded for
unset values (existing shell environment variables win; values are never
printed). They refuse to run unless `QA_BASE_URL` and every configured database
connection (`DATABASE_URL`, and `DATABASE_URL_UNPOOLED` when set) point at a
loopback host. That guard only checks the script's environment: start the
server with the same isolated local/test database. The cookie domain/name and
secure flag follow `QA_BASE_URL`; if `AUTH_URL` or `NEXTAUTH_URL` is set it
must match that origin. A custom HTTPS base URL needs a certificate Playwright
trusts. Never commit or print these values.

- `shots-admin-new-post.mjs` — fills the post form/previews but does not submit
  it.
- `shots-admin-status.mjs` — read-only by default: it never clicks `Save
  status` (10 screenshots). Set `QA_ALLOW_ADMIN_MUTATION=1` only with an
  isolated throwaway local database to also test saving unchanged status and
  empty-label validation (12 screenshots). The mutation path upserts
  `SiteStatus`.
- `shots-admin-testimonials.mjs` — checks the page rendered the zero-row empty
  state before any screenshot and refuses a populated database, so real
  testimonial data cannot be captured. It also asserts `Ctrl+K` focuses the
  search input.

`check-experience.mjs`, `shots-admin-status.mjs` and
`shots-admin-testimonials.mjs` close each context and the browser in `finally`
blocks; the other scripts close the browser after a successful run. No admin
script is part of automated validation.

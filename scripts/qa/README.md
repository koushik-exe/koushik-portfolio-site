# QA scripts

These are the manual Playwright checks and screenshot captures for the
portfolio. They are not wired into `npm test` or the build.

## Commands

Run from the repository root:

```powershell
node scripts/qa/check-contact.mjs
node scripts/qa/check-experience.mjs
node scripts/qa/shots-contact.mjs
node scripts/qa/shots-experience.mjs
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
| `shots-admin-new-post.mjs` | `admin-new-post` | 11 |
| `shots-admin-status.mjs` | `admin-status`   |   12 |
| `shots-admin-testimonials.mjs` | `admin-testimonials` | 11 |

## Public checks (safe against a local/test server)

- `check-contact.mjs` — `/contact` client interaction checks.
- `check-experience.mjs` — `/experience` responsive/theme audit (currently logs
  findings; it does not assert them yet).
- `shots-contact.mjs` — `/contact` screenshots across themes and widths.
- `shots-experience.mjs` — `/experience` screenshots and interaction states.

## Admin scripts — do not run against production or shared data

The three admin scripts forge a local admin session from `AUTH_SECRET` and
`ADMIN_GITHUB_ID` in the environment, with repository-root `.env` loaded for
unset values (existing shell environment variables win; values are never
printed). The cookie domain/name and secure flag follow `QA_BASE_URL`; if
`AUTH_URL` or `NEXTAUTH_URL` is set it must match that origin. A custom HTTPS
base URL needs a certificate Playwright trusts. Never commit or print these
values.

- `shots-admin-new-post.mjs` — fills the post form/previews but does not submit
  it. Requires a local server with matching admin environment values.
- `shots-admin-status.mjs` — **mutates the database** by clicking `Save status`
  (`SiteStatus` upsert). Run only against an isolated throwaway database, and
  not before the Batch 4 gating work is complete.
- `shots-admin-testimonials.mjs` — reads testimonial rows and assumes an empty
  table (the `Preview Sample` control only exists then). It must only ever run
  against an isolated zero-row test database, never populated/production data.

No admin script is part of automated validation.

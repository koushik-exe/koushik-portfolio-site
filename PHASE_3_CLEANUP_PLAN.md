# Phase 3 Cleanup Investigation Plan

**Date:** 2026-12-24

**Status:** Batches 1–5 executed and committed locally on `main` (CSS tokens, unused dependencies, QA relocation, admin QA hardening, documentation sync). Batch 6 (skill deduplication) is **blocked** pending explicit owner confirmation that Cursor and Devin are unused; all four skill directories are preserved. The investigation record below is preserved as historical.

**Branch:** `main` (original investigation baseline was `160a6f2` on `chore/batch-1-orphan-components`)

**Starting commit:** `24fe0f3` (`chore: remove obsolete historical planning docs`)
**Original applied fix:** `160a6f2` (`fix: use declared Playwright test import in lanyard renderer`)
**Cleanup commits (local, unpushed):** `9ff5909`, `361efcc`, `95b638b`, `4ca6463` (Batches 1–4); Batch 5 (documentation sync) is committed separately

---

## Investigation Summary

Six independent read-only reviews covered dependencies, Playwright/QA scripts, CSS tokens, documentation accuracy, agent skill duplication, and end-to-end risk review. Findings were checked against the repository, package manifests, lockfile, tests, and isolated renderer runs.

Starting baseline (before any Phase 3 edit):

- `npx tsc --noEmit` — pass.
- `npm run lint` — pass; 0 errors, 1 pre-existing warning (`shots-admin-status.mjs:71:16`, unused `previewText`).
- `npm test` — 23 test files / 204 tests passed.
- `npm run build` — pass, 26 static pages generated; app-path route manifest has 32 entries (24 static routes, 8 dynamic routes).
- Active lanyard artwork hashes recorded; repository working tree clean.

Applied during Phase 3 (only one source change):

- `scripts/lanyard-faces/render.mjs:1` changed from `import { chromium } from "playwright";` to `import { chromium } from "@playwright/test";`.
- Verified in an isolated temporary sandbox against the pre-fix baseline: byte-identical output images, unchanged layout measurements, unchanged active artwork, and all gates green.
- Committed separately as `160a6f2`; details in section 6.

No files were deleted; no packages were uninstalled; no CSS, existing documentation, QA scripts, or agent skills were modified. The remaining actions below are recommendations only.

---

## 1. Dependency Audit

All eight target packages were checked against `package.json`, `package-lock.json`, `npm ls`, `next.config.ts`, `eslint.config.mjs`, `prisma.config.ts`, `src/`, `scripts/`, and `prisma/`.

### Target packages

| Package | Declared | Why installed / current usage | Dev or prod need | Recommendation | Risk |
|---|---|---|---|---|---|
| `gsap` | `dependencies` (`^3.15.1`, `package.json:34`) | Added in the initial full-stack commit for Phase 9 scroll storytelling. The only GSAP-importing component was `src/components/motion/selected-work-motion.tsx`, removed in `48a18b5`. No `gsap`, `ScrollTrigger`, or `useGSAP` imports exist in `src/`, `scripts/`, or `prisma/`; only stale docs mention it. | Neither | **Remove** (`npm uninstall gsap`, lockfile updated by npm) | **LOW** |
| `@mdx-js/loader` | `dependencies` (`^3.1.1`, `package.json:22`) | Added for the originally planned Next.js MDX loader pipeline. No import or config reference; `next.config.ts` has no `createMDX`/`withMDX`; no `.mdx` files exist. Blog rendering uses `@mdx-js/mdx` directly. It is also an optional peer of `@next/mdx`. | Neither | **Remove** together with `@next/mdx` and `@mdx-js/react` | **LOW** |
| `@mdx-js/react` | `dependencies` (`^3.1.1`, `package.json:24`) | Added for the planned `@next/mdx` integration. No import, no `MDXProvider`, no `mdx-components.*` file. Actual rendering passes custom components to `evaluate()` via `react/jsx-runtime`. | Neither | **Remove** | **LOW** |
| `@next/mdx` | `dependencies` (`^16.4.6`, `package.json:25`) | Added for planned Next.js MDX file routes. Not imported in `next.config.ts`; no `.mdx` files. Blog uses `@mdx-js/mdx` `compile()`/`evaluate()`. | Neither | **Remove** | **LOW** |
| `prettier` | `devDependencies` (`^3.10.1`, `package.json:62`) | Added in the initial commit as planned formatting tooling. No Prettier config, ignore file, script, CI step, or editor configuration invokes it. Only stale docs mention it. | Neither | **Remove** unless the owner intends to configure formatting; update `AGENTS.md` when removed | **LOW** |
| `eslint-plugin-jsx-a11y` | `devDependencies` (`^6.10.2`, `package.json:61`) | Added for accessibility lint rules. `eslint.config.mjs` does not import it directly, but `eslint-config-next@16.4.6` declares and loads it (`eslint-plugin-jsx-a11y@6.10.2` deduped); its jsx-a11y rules remain active through that config. The direct root declaration is redundant. | Development only; package remains transitive | **Remove redundant direct declaration** (or keep as an explicit accessibility pin if preferred). Verify effective lint config after removal. | **LOW** |
| `@playwright/test` | `devDependencies` (`^1.65.2`, `package.json:53`) | Used by all seven root QA scripts (`chromium` import at line 1 of each) and indirectly supplies Playwright for `scripts/lanyard-faces/render.mjs`; after `160a6f2`, the renderer imports `@playwright/test` directly too. No Playwright test runner config or spec suite exists; usage is ad-hoc browser automation. | Development/QA only; not imported by application code or build | **Keep** until the QA scripts and renderer are retired or replaced | **HIGH** if removed |
| `playwright` | **Not declared**; transitive via `@playwright/test@1.65.2` | Installed as `@playwright/test` → `playwright@1.65.2` → `playwright-core@1.65.2`, hoisted to root `node_modules/playwright`. Before `160a6f2`, `render.mjs` imported `"playwright"` without declaring it; that dependency on hoisting is now removed. No tracked file imports `"playwright"` directly after the fix. Lock entries are marked `devOptional` also because Next declares an optional peer edge, but no application path uses Playwright. | Development/QA only | **Do not manage directly.** Keep it implicitly through `@playwright/test`; do not declare it separately now and do not remove `@playwright/test` until no scripts need it. | **HIGH** if its provider or scripts are removed without planning |

### Packages that must be preserved

Removing the wrong “apparently unused” dependency would break active features:

- **MDX runtime:** `@mdx-js/mdx` (`package.json:23`) and `remark-gfm` (`package.json:45`) power `src/lib/blog/render-mdx.tsx:2,257-262` (`evaluate()`) and `src/lib/blog/validate-mdx.ts:1,13-16` (`compile()`), plus `src/lib/blog/guard-mdx.test.ts`. `render-mdx.tsx:3` imports the type from `mdx/types`, supplied by transitive `@types/mdx` hoisted through `@mdx-js/mdx`; recheck `npm ls @types/mdx` and `npx tsc --noEmit` after any install change. `@mdx-js/mdx` is a runtime dependency and must not move to devDependencies.
- **Case studies are TSX, not MDX:** project detail content lives in TSX components; only blog content uses MDX.
- **Prisma/database tooling:** `@prisma/client`, `@prisma/adapter-neon`, and exact-pinned `prisma@7.10.1` are active in `src/lib/db.ts`, generated client code, `prisma.config.ts`, and package scripts (`prebuild`/`postinstall` run `prisma generate`). Keep the Prisma `allowScripts` entries.
- **Config/tooling runtime:** `dotenv` (`prisma.config.ts:1`; admin QA scripts), `tsx` (`prisma.config.ts:8` seed command).
- **CSS/build tooling:** `shadcn` (`@import "shadcn/tailwind.css"` at `src/app/globals.css:3`), `tw-animate-css` (`globals.css:2`), `tailwindcss`, `@tailwindcss/turbopack` (`next.config.ts:10-16`), `eslint`, `eslint-config-next`, `vitest`.
- **UI/runtime stack:** `motion` (`src/components/motion/reveal.tsx`, `src/components/home/glance-motion.tsx`, `record-motion.tsx`, blog progress/chart components), `lenis` (`src/components/providers/smooth-scroll.tsx`), `three`/`@types/three` (`src/components/home/lanyard/lanyard.tsx`, lazy-loaded via `lanyard-stage.tsx`), `next-auth`, `next-themes`, `radix-ui`, `lucide-react`, `cn`, `class-variance-authority`, `react-hook-form`, `@hookform/resolvers`, `resend`, `@upstash/ratelimit`, `@upstash/redis`, `zod`, `@vercel/analytics`.
- **Playwright:** `@playwright/test` supplies the declared browser automation capability for the QA scripts and renderer. Its Chromium binary is installed separately outside the repository and is still required.

### Removal notes

- Uninstall must be performed with npm (`npm uninstall ...`) so `package-lock.json` is regenerated; do not hand-edit lock entries.
- The root `postinstall` script runs `prisma generate`, so dependency cleanup should verify Prisma generation still exits cleanly.
- Existing docs describe GSAP, `@next/mdx`, and Prettier as part of the stack; those claims become stale after removal. The documentation batch should follow dependency cleanup so it matches the final manifest. Confirm first whether the owner wants `gsap`/`prettier` retained for future planned work rather than removed now.

---

## 2. QA Script Audit

Seven tracked root-level `.mjs` scripts exist; none is registered in `package.json`. All import `{ chromium } from "@playwright/test"` at line 1 and expect a running Next server at `http://localhost:3000` plus an installed Chromium binary. Five screenshot scripts recursively create their output directory and write PNGs.

| Script | Purpose / current flow | Playwright import | Env / auth / data side effects | Current output | Recommendation | Risk as-is |
|---|---|---|---|---|---|---|
| `check-contact.mjs` | Client-interaction checks on `/contact`: topic chip sync, empty-submit validation messages and focus, Request-intro state, `aria-pressed` | `@playwright/test` line 1 | No script env/auth; no DB writes (client validation stops before Server Action). Server-side layout still needs a reachable DB for nav data. | None | **Preserve; move** to `scripts/qa/` | **LOW** |
| `check-experience.mjs` | Light/dark × 375/768/1280 audit of `/experience`: overflow, headings, email-leak scan, filter hit heights, focus outline, filter click. Logs values but currently has no assertions. | `@playwright/test` line 1 | No script env/auth; read-only interactions; server DB needed for layout read. | None | **Preserve; move** to `scripts/qa/`; add assertions later (e.g., overflow ≤ 0, no email leak, hit target ≥ 44px) | **LOW** |
| `shots-contact.mjs` | Screenshots `/contact` light/dark × 3 widths plus 1280 intro and empty-submit error states | `@playwright/test` line 1 | No script env/auth; no DB writes; server DB needed for layout read. | `docs/stitch-review/2026-12-10-contact/` (14 PNGs expected) | **Move + repoint output** to temp/configured location | **MEDIUM** as-is; **LOW** after output fix |
| `shots-experience.mjs` | Screenshots `/experience` light/dark × 3 widths plus filter, tabs/disclosure, reduced-motion states; logs state values | `@playwright/test` line 1 | No script env/auth; read-only interactions; server DB needed for layout read. | `docs/stitch-review/2026-12-15-experience/` (9 PNGs expected) | **Preserve; move + repoint output**; update `docs/STITCH-RUNS.md` command references | **MEDIUM** as-is; **LOW** after output fix |
| `shots-admin-new-post.mjs` | Screenshots `/admin/posts/new` light/dark × 3 widths, filled form/split preview, and three MDX preview pills | `@playwright/test` line 1; also `dotenv/config`, `next-auth/jwt` | Requires `AUTH_SECRET` and `ADMIN_GITHUB_ID`; forges admin JWT cookie. Fills fields/previews only, never submits form: no DB write; does need matching server env and reachable admin context. | `docs/stitch-review/2026-12-16-admin-new-post/` (12 PNGs expected) | **Preserve; move + repoint output**; make `.env` resolution cwd-independent; run only with local/env-consistent settings | **MEDIUM** as-is; **LOW–MEDIUM** after hardening |
| `shots-admin-status.mjs` | Screenshots and interaction/a11y checks for `/admin/status`: themes/widths, presets/chips, hidden state, toast, validation, reduced motion, keyboard tab log | `@playwright/test` line 1; `dotenv/config`, `next-auth/jwt` | Requires `AUTH_SECRET` + `ADMIN_GITHUB_ID`; forges admin JWT. **Real DB write:** clicks `Save status` (current line ~200) → `saveStatus` → `prisma.siteStatus.upsert` + `revalidatePath` (`src/lib/actions/admin.ts:643-667`). Cleanup not wrapped in `try/finally`. | `docs/stitch-review/2026-12-17-admin-status/` (13 PNGs expected) | **Preserve but harden before running:** gate/disable the Save mutation by default (explicit opt-in only with isolated test DB), remove dead `previewSection`/`previewText` code (current line 71 warning), repoint output; move to `scripts/qa/` | **HIGH** as-is |
| `shots-admin-testimonials.mjs` | Screenshots and overflow/Ctrl+K/tab-order checks for `/admin/testimonials`: light/dark, widths, sample preview, sample draft, filter/sort, reduced motion | `@playwright/test` line 1; `dotenv/config`, `next-auth/jwt` | Requires `AUTH_SECRET` + `ADMIN_GITHUB_ID`; forges admin JWT. Page reads testimonials from DB; script interactions are client-only (no Server Action writes), but **assumes zero testimonial rows** for the “Preview Sample” control to exist. With populated DB rows, it can fail or capture real/draft data into screenshots (privacy concern). | `docs/stitch-review/2026-12-17-admin-testimonials/` (14 PNGs expected) | **Preserve; move + repoint output**; guard zero-row/test-DB precondition, avoid screenshot capture of real rows, add a real assertion for Ctrl+K later | **MEDIUM–HIGH** as-is |

### Global QA findings and target design

- **All seven remain useful; none should be silently deleted.** The safe direction is relocation plus targeted hardening, preserving regression/visual capabilities. Deleting the two check scripts would lose the only contact validation/focus and experience theme/overflow/email-leak checks; deleting the screenshot scripts would lose visual state coverage not provided by the 23-check smoke verifier.
- **Output must stop targeting `docs/stitch-review/`.** That directory is currently absent and is not in `.gitignore`. All five screenshot scripts call `fs.mkdirSync(dir, { recursive: true })`, so running them today recreates a non-ignored historical folder and dirties `git status` (privacy/git-risk if admin/testimonial images are captured).
- **Preferred output location:** an OS temporary directory by default, e.g. `path.join(os.tmpdir(), "koushik-portfolio-qa", <suite>)` (optionally include a run timestamp), with a `QA_OUT_DIR` environment variable or CLI override, and print the resolved output path when the run finishes. This requires no `.gitignore` change, cannot be accidentally committed, and guarantees `docs/stitch-review/` is never recreated. If the owner wants repo-local artifacts, use a dedicated gitignored folder such as `/.qa/` resolved from the script file location, never `docs/stitch-review/`; merely adding `docs/stitch-review/` to `.gitignore` would hide the obsolete behavior rather than remove it.
- **Recommended layout:**

```text
scripts/
  qa/
    lib/qa-paths.mjs            # optional shared helper: base URL + temp output resolver
    check-contact.mjs
    check-experience.mjs
    shots-contact.mjs
    shots-experience.mjs
    shots-admin-new-post.mjs
    shots-admin-status.mjs
    shots-admin-testimonials.mjs
    README.md                   # optional: server/DB/env prerequisites and output location
  lanyard-faces/render.mjs      # existing renderer
  stitch-attach.mjs             # existing
  stitch-mcp-bridge.mjs         # existing
```

- Replace hardcoded `http://localhost:3000` when convenient with a configurable base (`process.argv[2] ?? process.env.QA_BASE_URL ?? "http://localhost:3000"`), matching the external smoke verifier's ability to target another port.
- Moving the three admin scripts deeper makes `import "dotenv/config"` cwd-dependent. Use an explicit repo-root `.env` path (resolved from `import.meta.url`, two levels up from `scripts/qa/`) so they work from any cwd. Never print or commit env values; required names are `AUTH_SECRET` and `ADMIN_GITHUB_ID`.
- The external temporary verifier (`verify-app.mjs`) remains complementary: it performs 23 unauthenticated smoke/guard/SEO/API assertions with real pass/fail output and no screenshots or admin mutations. It does not replace the interaction/visual checks in these scripts. Consider optionally versioning a smoke script under `scripts/qa/` later if the owner wants it tracked.
- Update `docs/STITCH-RUNS.md` command examples (`node shots-experience.mjs` / `node check-experience.mjs` at lines ~2667-2668) and the top archival note after relocation; preserve historical path listings as history. If npm wrappers are added later, use new names (the existing `"check"` script is already used for typecheck/lint/build).
- Admin scripts must never run against production/shared data during cleanup verification. After Batch 4, `shots-admin-status.mjs` should default to no database mutation; any opt-in write test must use an isolated local/test database. `shots-admin-testimonials.mjs` should skip or refuse screenshot capture when testimonial rows exist unless an isolated test DB is explicitly used.

---

## 3. CSS Cleanup Recommendations

`src/app/globals.css` is the sole tracked CSS file (plus Tailwind/shadcn imports). All target declarations were searched statically, in TS/TSX strings and template literals, in dynamic class construction, and against compiled `.next` CSS.

| Token / group | Definitions | References found | Recommendation | Risk | Reason |
|---|---|---|---|---|---|
| Sidebar theme tokens: `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring` plus `--color-sidebar*` mappings | `src/app/globals.css:14-21` (`@theme inline`), `199-206` (`:root`), `256-263` (`.dark`) | **Zero runtime/static/dynamic references**; only docs/plans/snippets mention sidebar concepts. No `sidebar.tsx`, no `bg-sidebar`/`text-sidebar` utilities, no `var(--sidebar*)` in source or compiled CSS. | **KEEP** | Removal: **LOW** for current build, **MEDIUM** for shadcn compatibility | Standard shadcn/ui Nova theme contract; `components.json` sets `cssVariables: true` and `style: radix-nova`, and `AGENTS.md` requires shadcn-first UI. Removing them could leave future `npx shadcn add sidebar`/blocks without expected tokens. Cost is only 24 declarations. If the owner later prefers strict trimming, remove all three blocks together so no `@theme inline` mapping dangles. |
| `--heat-3` | `src/app/globals.css:197` (`:root` only; no dark definition) | **Zero code references.** About cadence level 3 uses `bg-link`; only `--heat-0/1/2` are consumed. One historical mention in `docs/STITCH-RUNS.md:1894`. | **REMOVE** line 197 | **LOW** | Confirmed dead leftover; no consumer in light or dark themes. |
| `--surface-sheen-a` | `src/app/globals.css:280` (`.dark` only; no light definition) | **Zero code references.** `.glance-sheen` uses `--foreground`, not this token. `DESIGN.md:2183` records an earlier sheen-token removal. | **REMOVE** line 280 | **LOW** | Dead declaration left after earlier sheen cleanup; no gradient/animation consumes it. |
| `--surface-sheen-b` | `src/app/globals.css:281` (`.dark` only; no light definition) | **Zero code references.** | **REMOVE** line 281 | **LOW** | Same as above. |

### Tokens and styles that must be preserved

- `--heat-0`, `--heat-1`, `--heat-2` and their dark overrides (`globals.css:194-196,252-254`): used by `src/components/about/about-hero.tsx:27`, `src/components/about/experience-dossier.tsx:117,119`, and `src/app/globals.css:539,555` (`--role-tint`).
- Other `--surface-*` tokens (`--surface-vignette`, `--surface-beam`, `--surface-spot`, `--surface-glow`, `--surface-glow-warm`, `--surface-glow-floor`, `--surface-glow-accent`): used by body atmosphere rules (`globals.css:300-336`); `--surface-glow-warm` is also used by `src/components/home/home-board.tsx:37`.
- `.glance-sheen` (`globals.css:409-416`), its reduced-motion hiding (`globals.css:700-702`), and `[data-glance-sheen]` usage in `src/components/home/hero-ledger.tsx:64-65` / `src/components/home/glance-motion.tsx`: active effect uses `--foreground` only.
- Dynamic `project-tool-${key}` classes in `src/components/projects/tool-icon.tsx:43` and `.project-tool-*` rules (`globals.css:767-799`) with `--tool-a/b/c`: genuine dynamic usage with fixed keys (`python`, `n8n`, `ollama`, `sheets`, `html`, `tailwind`) from `src/lib/project-tools.ts:56-67`; false positive for a naive dead-CSS search and must stay.
- Typography tokens/fonts, keyframes/animations, responsive layout rules, gradients, Tailwind utilities, and the sidebar token contract above. Three.js `sheen` material properties in `lanyard.tsx` are unrelated to CSS variables.

Removing only `--heat-3` and `--surface-sheen-a/b` has no expected effect on light/dark themes, responsive layouts at 375/768/1280, typography, animations, Motion/Lenis/GSAP state, gradients, or Tailwind utilities. Sidebar tokens should be preserved for now rather than deleted merely because they have zero current consumers.

---

## 4. Documentation Corrections

These are corrections to make **later**, after dependency and QA-script decisions are final. No existing documentation was edited in this phase. Do not change facts in `PROFILE.md`, do not claim unverified live database/deployment/Resend/Lighthouse state, and preserve historical changelog entries as history.

### Verified current facts to use when updating

- Next.js `16.4.6`, React / React DOM `19.3.0`, TypeScript `5.9.3`, Tailwind CSS `4.3.3`, Motion `14.14.0`, Lenis `^1.3.27`, Three `0.187.0`, NextAuth `5.0.0-beta.32`.
- Prisma is exact-pinned to `7.10.1` (`@prisma/client`, `@prisma/adapter-neon`, `prisma`), generated to local gitignored output, configured by `prisma.config.ts` with `dotenv/config` and `DATABASE_URL_UNPOOLED` for CLI operations; application client uses pooled `DATABASE_URL` via Neon adapter.
- MDX implementation is `@mdx-js/mdx` `compile()` / `evaluate()` plus `remark-gfm` and local React components, not `@next/mdx`; case studies are TSX components.
- Motion usage lives in `src/components/motion/reveal.tsx`, `src/components/home/glance-motion.tsx`, `src/components/home/record-motion.tsx`, `src/components/blog/reading-progress.tsx`, and `src/components/blog/chart-draw-in.tsx`. There are no GSAP/ScrollTrigger/useGSAP imports in current source; Three.js powers the lanyard, Lenis handles smooth scrolling.
- Tests: 23 files / 204 tests passing (`npm test`). Build: 26 static pages; 32 app-path route entries. Lint: 0 errors, one pre-existing warning in `shots-admin-status.mjs` that Batch 4 should remove.

### `README.md`

| Lines | Outdated claim | Verified fact | Suggested correction | Severity |
|---|---|---|---|---|
| 6-7 | Comment placeholders for live link and `docs/screenshot-home.png` | File is absent and deployment state is not established in the repo | Keep explicit TODO/placeholders or remove dead screenshot reference; do not claim deployment | Low–Medium |
| 11-15 | Status says only home page is done; About/Experience next; Projects, Blog, Contact, admin “planned” | `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/contact`, and `/admin` all exist with working implementations | Update status to current implemented surface; list actual launch blockers instead | High |
| 19-21 | Stack excludes Prisma/Auth/MDX/etc.; calls PostgreSQL/Prisma/Auth.js/Zod/MDX/Resend “Planned” | All are implemented in the repo; add Motion/Three/shadcn/Tailwind/etc. and specify `@mdx-js/mdx` | Replace “Planned” with actual stack; qualify live services as unverified unless checked | High |
| 30-38 | Setup says fill `.env` “when features that need them are added” | Current features already require env values; commands should include Prisma generate/migrate/seed context as appropriate | Rewrite setup for current app state | Low |
| 42-43 | “Every page is built to WCAG 2.2 AA” | Accessibility rules exist, but Lighthouse/manual audit is not complete in repo records | Say “designed to target WCAG 2.2 AA; manual audit and Lighthouse pending” | Medium |

### `docs/STATUS.md`

| Lines | Outdated claim | Verified fact | Suggested correction | Severity |
|---|---|---|---|---|
| 3 | “Updated 2026-12-02, after Home 2.0” | Repository is at 2026-12-24 and has later work/decisions through DESIGN 3.23 | Update date/snapshot or clearly label file as historical | Medium |
| 14, 40, 49 | “One unpublished sample draft is seeded” / seeded sample stays draft | No `.mdx` files exist; `prisma/sample-post.mdx` is absent; `prisma/seed.ts` seeds projects/site status and only counts Post rows, creating no Post | Remove sample-draft claim or restore fixture/seeding and verify; do not assert live DB contents | High |
| 15 | “home GSAP ScrollTrigger rows” | Zero GSAP imports in current source; home uses Motion islands and Three lanyard; `DESIGN.md:1981` records removal | Replace with Motion-based description or mark historical | High |
| 16 | “120-160 character descriptions” | `src/lib/seo.ts:35` caps descriptions at 160, not a 120 minimum | Say “capped at 160 characters” or add validation | Low |
| 17, 21 | Current Home 2.0 board description; “waits for Koushik's review and commit” | Home 2.0 is historical/superseded by later home decisions; working tree is clean at later commits | Mark Home 2.0 historical or describe current home; remove “waits for commit” | Medium |
| 25 | `npm test` (87 tests) | Current suite: 23 files / 204 tests; lint has one warning; build passes 26 static pages | Update count/date and note pre-existing lint warning if giving exact gate results | High |
| 26 | “missing project and unpublished draft 404” smoke claim | Draft fixture absent in repo; `/testimonials` is a real noindex route, not normally 404 | Label as dated local historical run; remove draft claim; avoid implying current deployment | Medium |
| 42-43 | Resume PDF “out of date”; `CONTACT_FROM` test sender | File absent local; env value cannot be verified from repo | Say resume PDF absent/gitignored; mark env/Resend state unverified | Low |

Preserve accurate statements: stack/phase summaries, Lighthouse not run (`:28`), testimonial publication/consent gating (`:41`), launch blockers framework, and security headers/PWA/Speed Insights “not built” list.

### `docs/TODO.md`

| Lines | Outdated/risky claim | Verified fact | Suggested correction | Severity |
|---|---|---|---|---|
| 3-7 | Header lists `identity-card`, `current-card`, `proof-ledger`, `pipeline`, `contact-section`, etc. as built home components | Those files are not present in current `src/components/home/`; current home components differ (`home-board`, `selected-work`, `project-card`, `record-section`, `toolkit-section`, `closing-cta`, etc.) | Label historical or update inventory | Medium |
| 20-21 | Verification says “87 tests” / “no commit” | Current: 23 files / 204 tests; repository has commits and clean state | Replace with current fact or label historical | High |
| 31-32 | **Item 10.14:** “delete `src/lib/projects.ts`; `seed.ts` still imports `featuredProjects`, so update the import before deleting” | **Dangerous/incomplete:** live imports are `prisma/seed.ts:7` (`projects`, `featuredProjects`), `src/components/home/selected-work.tsx:7,32` (`projectsIntro`), and `src/components/projects/projects-showcase.tsx:5,55` (`projectsIntro`) | Do **not** delete `src/lib/projects.ts` yet. Rewrite item as blocked/multi-consumer migration listing all three consumers and required refactor/validation. | High |
| 36, 39 | “complete except 10.14” / “Do not commit” | Stale project-status/process statements | Remove or mark historical | Medium |
| 56 | Sample draft published 200/reverted 404 claim | No sample `.mdx` fixture and seed creates no Post rows; not reproducible from repo | Remove or restore fixture and verify; label historical only | High |
| 58 | “resume PDF exists but is gitignored” | `public/Koushik_C_Resume.pdf` is absent in working tree (gitignored) | Say absent locally/gitignored until a current copy is hosted | Low |
| 65 | Phase 9 “Motion + GSAP” active | GSAP removed; Motion active | Mark GSAP historical/removed | Low |

`docs/LAUNCH.md` also contains sample-draft/87-test claims (`:9,102,108,116`); update it in the same documentation batch for consistency, while keeping live operational checks clearly marked as owner actions.

### `AGENTS.md`

| Lines | Outdated claim | Verified fact | Suggested correction | Severity |
|---|---|---|---|---|
| 51 | Active stack lists `GSAP + ScrollTrigger (scroll storytelling)` | No current GSAP imports or `useGSAP`; Motion, Lenis, Three are active | Remove/mark GSAP as unused/historical; add Three.js where relevant | High |
| 55 | `MDX (@next/mdx) for blog and case studies` | Blog uses `@mdx-js/mdx` `evaluate()`/`compile()` + `remark-gfm`; case studies are TSX | Replace with actual MDX stack and clarify case studies are TSX | High |
| 57 | Lists Prettier and Playwright as if configured tooling | Prettier has no config/script; Playwright is used in ad-hoc root scripts, not wired to a config/CI runner | Say installed/used only in descriptors, or update after cleanup decisions | Low |
| 84, 194 | Require cleanup using GSAP/`useGSAP` | No GSAP path remains; Motion cleanup uses `useEffect` and generic cleanup | Rewrite cleanup rule for Motion/Three/Lenis/timers/listeners; mark GSAP historical | Medium |
| 92-93 | Motion islands live only under `src/components/motion/` | Motion islands also exist under `src/components/home/` and `src/components/blog/` | Update directory guidance | Medium |
| 103-111 | Pages list says `/projects` filterable grid, `/testimonials` hidden, loading states | `/projects` is a filter-dock bento archive; `/testimonials` is a present noindex page with gating; no `loading.tsx` files exist | Update descriptions; clarify conditional resume and testimonial gating; remove loading-states claim unless added | Medium |
| 207-217 | Build phases presented as active roadmap with GSAP ScrollTrigger in Phase 9 | Repository is past those phases; home GSAP removed; phase list is historical | Label as historical phase plan or replace with current backlog | Medium |

Preserve: identity/audience framing, ICU/rank priority rules, privacy constraints, Next.js 16.4.6 / TypeScript / Tailwind / shadcn / Lucide / next-themes stack, Cache Components disabled, Prisma 7.10.1 pin and `prisma.config.ts` split pool/direct URLs, Vitest scope, animation policy with `prefers-reduced-motion`, and docs structure.

### `DESIGN.md`

| Lines | Outdated claim | Verified fact | Suggested correction | Severity |
|---|---|---|---|---|
| 7-8 | Header says Version 3.15 while changelog runs through 3.23 (`2194-2201`) | Later decisions exist through 2026-12-17 | Align header version/status summary with latest changelog entry or label header summary as last major | Medium |
| 1960 | Claims unpublished sample draft seeded from `prisma/sample-post.mdx` | File and all `.mdx` files absent; seed creates no Post | Remove claim or restore fixture/seeding and verify; label live DB state unverified | High |
| 2570-2571 | Home component inventory includes absent `pipeline` and `contact-section` under `src/components/home/` | Actual closing component is `src/components/closing-cta.tsx`; listed files are absent | Update current-build inventory; keep historical notes clearly historical | Medium |

Historical GSAP entries (`DESIGN.md:790-792,1862-1864,1963,1981,2174-2177`) are changelog/decision history and should remain, clearly marked retired where applicable; do not rewrite history. Preserve accurate MDX pipeline (`1508-1515`), retired-home-GSAP record (`1981`), and Lighthouse/launch-pending notes.

---

## 5. Agent Skill Duplication Analysis

### Inventory

All eight files are tracked regular files (no symlinks), added together in initial commit `ee4b946`, never modified since. Each skill exists as four byte-identical copies:

| Skill | Bytes per copy | Lines | SHA-256 | Copies / locations | Total bytes |
|---|---:|---:|---|---|---:|
| `prisma-composer-core-concepts/SKILL.md` | 60,279 | 796 | `1A7DDE03D2849A974DD72791DB9D71742A6362B5D707AED7415D6507096817AA` | `.agents/skills/`, `.claude/skills/`, `.cursor/skills/`, `.devin/skills/` | 241,116 |
| `prisma-platform-core-concepts/SKILL.md` | 22,776 | 450 | `7086ABF2324F0B52E7F7A4A2F947F9E57E6A8DBBF3ACF1306FA1F03C8FA469CB` | same four directories | 91,104 |
| **Total** | | | | **8 files; 2 unique contents** | **332,220** |

- 6 files / 249,165 bytes are redundant copies; each extra `.cursor` or `.devin` directory contributes 83,055 bytes.
- Git stores only the two unique content blobs; duplication is in working-tree/tree entries.
- CRLF working copy; Git index LF; `core.symlinks=false` on this Windows checkout.

### Active tool and discovery evidence

- **OpenCode is the repo-evidenced active agent runtime:** `opencode.json` configures the Stitch MCP server; `docs/MCP-STITCH.md` and `DESIGN.md:2126` describe OpenCode; `docs/UI-REFERENCES.md:75-101` discusses project skills and says `prisma-*` skills are installed outside the project set. Local environment checks are consistent: OpenCode is installed, with no Cursor or Devin CLI traces found; Claude Code compatibility is worth retaining because a Claude-compatible global skill setup exists. Treat local environment evidence as advisory; confirm tool usage with the owner.
- No `CLAUDE.md`, `.cursor/rules`, `.devin` config, project skill lockfile, or repo references to these directories were found. Only the four duplicated skill trees exist.
- Discovery paths (per current tool documentation; verify in installed tools before changing):
  - `.agents/skills/` — read by OpenCode (higher precedence than `.claude`), Cursor, Devin, and Vercel `skills` tooling; not read by Claude Code.
  - `.claude/skills/` — native Claude Code project path; also loaded by OpenCode and documented compatibility paths for Cursor/other tools.
  - `.cursor/skills/` — Cursor path; not loaded by OpenCode.
  - `.devin/skills/` — Devin CLI path; not loaded by OpenCode.
- Consequence: OpenCode currently sees duplicate skill IDs because it reads both `.agents/skills` and `.claude/skills`; edits made only to `.claude` could be shadowed by `.agents`. Removing `.cursor` and `.devin` would not affect OpenCode.
- Content caveat: `prisma-composer-core-concepts` targets `@prisma/composer 0.39.0` (package not installed), and `prisma-platform-core-concepts` targets Prisma Platform `8.0.0-rc.34` while this repo pins Prisma ORM `7.10.1` and `AGENTS.md` says not to upgrade to Prisma 8 RC. Neither skill should be silently treated as authoritative for Prisma ORM 7 schema work; decide separately whether to update or remove them and adjust `AGENTS.md:65` / `docs/UI-REFERENCES.md:90` if needed.

### Centralization options

| Option | Change | Bytes saved | Risk | Notes |
|---|---|---:|---|---|
| **A. Drop `.cursor` + `.devin` only** | Keep `.agents/skills` + `.claude/skills` | **166,110** (4 files) | **LOW** if Cursor/Devin truly unused | Removes paths the evidenced active tool does not read; keeps OpenCode + Claude Code native compatibility; docs show fallback discovery for Cursor/Devin via `.agents`/`.claude` |
| B. Single `.claude/skills` | Delete `.agents`, `.cursor`, `.devin` | 249,165 (6 files) | **LOW–MEDIUM** | Claude native; OpenCode/Cursor/Devin compatibility paths documented, but relies on compat behavior and diverges from `.agents` canonical convention |
| C. Single `.agents/skills` | Delete `.claude`, `.cursor`, `.devin` | 249,165 (6 files) | **MEDIUM** | Best cross-agent standard, but Claude Code would lose project skills unless installed globally or re-enabled |
| D. Symlink copies to canonical | Commit symlinks/junctions | ~249,165 working-tree bytes as links | **HIGH** | Not portable on this repo: `core.symlinks=false`; Windows checkouts without symlink permissions materialize text link files and break discovery; tool support varies |
| E. Canonical + sync script | One source + copy/sync workflow | Similar to B/C | **MEDIUM** | Adds maintenance/generated drift and tracked-vs-ignored decisions; overkill for two skills |
| F. Keep all four | No change | 0 | **LOW** (zero change) | No breakage, but retains duplicate IDs/shadowing risk and 249,165 redundant bytes |
| G. Delete all four | Remove skills and update docs | 332,220 (8 files) | **MEDIUM–HIGH** | Breaks existing OpenCode skill availability and contradicts `AGENTS.md:65` / `UI-REFERENCES.md:90` unless docs and owner expectations are updated |

**Recommendation:** Option A after owner confirmation that Cursor and Devin are not used on this repository: remove `.cursor/skills/prisma-*/SKILL.md` and `.devin/skills/prisma-*/SKILL.md` (4 files, 166,110 bytes), keep `.agents/skills` and `.claude/skills` unchanged. Do not use committed symlinks. If the owner wants one copy later, prefer `.claude/skills` only when all tools rely on documented compatibility, or `.agents/skills` only if Claude Code is confirmed unused for this project. Before removing anything, record hashes, preserve `.agents`/`.claude` untouched, and verify skill discovery in a fresh OpenCode session (plus each actually used tool); do not delete skills whose content/authority decision is still open.

---

## 6. Playwright Dependency Findings

### Dependency relationship before the fix

- `package.json:53` declares `"@playwright/test": "^1.65.2"` in `devDependencies`. `package.json` does **not** declare `playwright` directly.
- Installed tree: `@playwright/test@1.65.2` → `playwright@1.65.2` → `playwright-core@1.65.2`; `playwright` is hoisted to root `node_modules/playwright`. Lock entries carry `devOptional` also because Next declares `@playwright/test` as an optional peer, but application code does not depend on it.
- All seven QA scripts already imported `{ chromium } from "@playwright/test"`.
- `scripts/lanyard-faces/render.mjs:1` imported `{ chromium } from "playwright"` without declaring `playwright`, working only because of npm hoisting. Removing `@playwright/test` would have broken both the renderer and QA scripts. The renderer imports `chromium` only to launch headless Chromium; both import paths resolve to the same `chromium` export object (`@playwright/test` re-exports from `playwright/test`).

### Applied correction

Committed separately as **`160a6f2`** (`fix: use declared Playwright test import in lanyard renderer`):

```diff
diff --git a/scripts/lanyard-faces/render.mjs b/scripts/lanyard-faces/render.mjs
--- a/scripts/lanyard-faces/render.mjs
+++ b/scripts/lanyard-faces/render.mjs
@@ -1,4 +1,4 @@
-import { chromium } from "playwright";
+import { chromium } from "@playwright/test";
 import { fileURLToPath } from "node:url";
 import { dirname, resolve } from "node:path";
 import { access, mkdir, readFile } from "node:fs/promises";
```

One file changed, one line replaced. No package, lockfile, CSS, QA script, skill, doc, or asset change in that commit.

### Isolated behavior verification (no active artwork overwritten)

The renderer hardcodes `outDir = resolve(root, "public/lanyard")` and overwrites tracked card PNGs, so it was never run in the repository. Verification used a temporary sandbox outside the repo containing copies of `render.mjs`, `front.html`, `back.html`, and `package.json`, plus a junction to the repository's `node_modules`. The gitignored private `portrait.*` source was not copied or read; the script rendered its geometric placeholder.

| Check | Baseline before fix | After fix | Result |
|---|---|---|---|
| `npm run lanyard:render` exit code | 0 (two consecutive runs) | 0 | Pass |
| Log output | `portrait: none — the geometric placeholder will render`; both faces layout `cardHeight:619`, `scrollHeight:619`, `scrollWidth:440`, `topBarY:54`; normalized portrait frame logged | Same | Identical behavior |
| Sandbox `card-front.png` | 714,950 B, 1024×1440, SHA-256 `8a8db6086235567f06daa14439fb8d2111fec27c91c8e39ca6150620b87d0b65` (deterministic across two runs) | Same bytes/dimensions/SHA-256 | Byte-identical |
| Sandbox `card-back.png` | 903,289 B, 1024×1440, SHA-256 `a69d9c22e0beeda15f156771db4b01feeae73500655f2ce01dcedbe497645c96` (deterministic) | Same bytes/dimensions/SHA-256 | Byte-identical |
| Active repo `public/lanyard/card-front.png` | 928,014 B; SHA-256 `a16b9b37d0f62a4ee167a56f7daad8448bd58e80dc4918529294ef98be9fb3f7` | Byte-identical | Untouched |
| Active repo `public/lanyard/card-back.png` | 903,304 B; SHA-256 `d0b158ebb543e6aeeb034fc1f2a3df7b8ee45ffb48632e697964ef12c1a11311` | Byte-identical | Untouched |
| Active repo `public/lanyard/strap.svg` | 1,198 B; SHA-256 `b4db15db74fea12d4cb927feba5b904b90c05f171cd24f46da4ba255c70a4917` | Byte-identical | Untouched |

The active front PNG size/hash differs from the no-portrait sandbox output because the active artwork was produced with the private portrait source; that private source was deliberately not copied or opened. The sandbox comparison proves the import change itself does not alter rendering behavior.

### Post-fix repository gates

- `npx tsc --noEmit` — pass.
- `npm run lint` — pass; 0 errors, only pre-existing `shots-admin-status.mjs:71:16` warning.
- `npm test` — 23 test files / 204 tests passed.
- `npm run build` — pass; 26 static pages generated; route manifest remains 32 app-path entries (24 static, 8 dynamic).
- Browser regression via the existing 23-check external verifier against a production server — 23/23 passed; zero uncaught page errors.
- `git status` clean after commit; `main` untouched; nothing pushed or merged.

**Conclusion:** the import correction is safe, behavior-preserving, and now verified. Keep `@playwright/test` in `devDependencies`; do not add a separate `playwright` declaration. Remaining non-code caveats are unchanged by this fix: Chromium must be installed, the HTML pages need font/network availability, the renderer overwrites active card textures when run in the repo, and the script lacks `try/finally` browser cleanup. Future render verification should continue to use a temp sandbox.

---

## 7. Risk Assessment

| Proposed action | Risk | Evidence | Hidden dependency / concern | Required mitigation |
|---|---|---|---|---|
| Remove unused production dependencies: `gsap`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx` | **LOW** | `package.json:22,24,25,34`; zero source imports; `next.config.ts:3-20` has no MDX wrapper; actual MDX imports only `@mdx-js/mdx` in `render-mdx.tsx`, `validate-mdx.ts`, `guard-mdx.test.ts` | `mdx/types` relies on transitive `@types/mdx` via kept `@mdx-js/mdx`; docs still claim GSAP/@next/mdx | Inspect `npm ls @types/mdx @mdx-js/mdx`; uninstall via npm; run full gates and browser regression; update docs in Batch 5 |
| Remove unused dev declaration `prettier` | **LOW** | `package.json:62`; no config/script/CI reference | Owner may intend future formatting setup; `AGENTS.md:57` mentions it | Confirm intent; update AGENTS; full gates |
| Remove redundant direct `eslint-plugin-jsx-a11y` | **LOW** | `package.json:61`; `eslint.config.mjs:1-18` does not import it; `eslint-config-next@16.4.6` supplies `6.10.2` deduped | Accessibility rules depend on transitive provider; keeping explicit pin is defensible | Verify `npm ls eslint-plugin-jsx-a11y` and effective config still enables jsx-a11y rules; if uncertain, keep it |
| Keep `@playwright/test` / transitive `playwright`; renderer import fix | Applied fix **LOW**; removal **HIGH** | `package.json:53`; 7 QA scripts; `render.mjs:1`; `npm ls` relationship; fix verified in section 6 | Removing package breaks renderer and QA; Chromium is external; active artwork overwrite risk when running renderer in repo | Keep package; use temp sandbox for any future render validation; no new direct `playwright` declaration |
| Remove `--heat-3` and `--surface-sheen-a/b` | **LOW** | `globals.css:197,280-281`; zero references in static/dynamic/compiled search | Preserve `--heat-0/1/2`, other `--surface-*`, `.glance-sheen`, dynamic `project-tool-*` | Verify both themes, 375/768/1280, reduced motion, tests/build/browser gates |
| Remove sidebar theme tokens | **LOW** now / **MEDIUM** compatibility | `globals.css:14-21,199-206,256-263`; zero current references; `components.json` shadcn `cssVariables: true` | Standard shadcn sidebar contract; future `shadcn add sidebar`; removing only mapping blocks leaves dangling vars | Recommend **KEEP**; if ever removed, remove all three blocks and document restoration; not in Batch 1 |
| Move all 7 QA scripts to `scripts/qa/` and repoint outputs | **MEDIUM** mechanical; **LOW** after verification | Root scripts tracked, none in `package.json`; `STITCH-RUNS.md:6-9,2667-2668`; output paths hardcoded under `docs/stitch-review` | Doc commands break if not updated; cwd-dependent `dotenv/config`; moving alone leaves DB-write and zero-row issues | Move + repoint in one batch; explicit repo-root `.env` path; update STITCH-RUNS; verify public scripts and lint; do not run admin write paths except isolated test DB |
| Harden `shots-admin-status.mjs` DB write + dead code | **HIGH** as-is; **MEDIUM** modification | Real `saveStatus` upsert at current L200 via `src/lib/actions/admin.ts:643-667`; `previewText` dead code warning at L71; output path L6-7 | Uses `.env` secrets to forge admin JWT; writes real SiteStatus row; errors can leave browser open | Gate Save mutation behind explicit opt-in + isolated test DB; default run non-mutating; remove dead code; wrap cleanup; never test against production DB; keep out of automatic gates |
| Harden `shots-admin-testimonials.mjs` zero-row assumption | **MEDIUM–HIGH** as-is; **LOW–MEDIUM** after guard | Current control requires `total === 0`; DB read via page; output path L6-7; screenshots would include real/draft rows if populated (privacy rank 1) | Real data leakage into untracked screenshots; screenshots path not ignored | Guard/skip when rows exist; use isolated test DB or explicit test data; temp output only; update docs prerequisites |
| Update stale documentation (README, STATUS, TODO, AGENTS, DESIGN, LAUNCH consistency) | **LOW** operationally; **HIGH importance** for TODO 10.14 | Section 4 evidence; no live secrets; docs only | Do not invent live DB/deployment facts; preserve history; update after dependency/QA decisions; no code deletion | Follow verified facts; privacy scan; mark unverified ops facts; preserve `PROFILE.md` |
| Execute TODO item 10.14 and delete `src/lib/projects.ts` | **HIGH** / **FORBIDDEN** in cleanup | Live imports in `prisma/seed.ts:7`, `selected-work.tsx:7,32`, `projects-showcase.tsx:5,55` | Breaks build/home/projects/seed if done as current TODO says | Do not delete; only correct TODO warning in docs batch; schedule separate refactor with full gates later |
| Deduplicate skills Option A (remove `.cursor` + `.devin` copies) | **MEDIUM** contingent; **LOW** if tools confirmed unused | 8 tracked files, 4 identical copies each; `opencode.json` active; no Cursor/Devin repo evidence; local check no traces | Tool discovery conventions and docs can change; duplicate ID shadowing in OpenCode; Prisma skill content targets different versions | Confirm owner does not use Cursor/Devin; keep `.agents`/`.claude`; verify fresh OpenCode session discovers both skills; no symlinks; gates |
| Commit symlinked skill directories | **HIGH** | Skill auditor found `core.symlinks=false` on this Windows checkout | Committed links materialize as text files on Windows without symlink support; tool behavior varies | Do not use symlinks; keep real files or use documented sync option if ever needed |
| Run QA screenshots into `docs/stitch-review/` or run admin scripts against production/shared DB | **HIGH** / **FORBIDDEN** | Five scripts hardcode paths and create dirs; `docs/stitch-review` absent and not ignored; admin scripts forge secrets + DB write/read | Untracked artifacts, possible real/draft data in screenshots, DB mutation | Use temp/configured output; run only read-only public scripts by default; isolated local test DB only for admin/DB tests |

---

## 8. Recommended Execution Batches

Each batch should be a separate, focused commit, executed only after owner approval and followed by the full validation strategy in section 9. Do not combine batches; stop for review after each batch. Do not push or merge.

### Batch 0 — Applied and verified

- **Commit `160a6f2`:** one-line Playwright import fix in `scripts/lanyard-faces/render.mjs`.
- No further action needed; keep as baseline for subsequent batches.

### Batch 1 — Dead CSS tokens

- Modify `src/app/globals.css`: remove `--heat-3` (line 197) and `--surface-sheen-a/b` (lines 280-281).
- Keep sidebar tokens, all `--heat-0/1/2`, all other `--surface-*`, animations, typography, layout, and dynamic `project-tool-*` rules untouched.
- Suggested commit: `chore: remove unused heat and sheen CSS tokens`.
- Risk: **LOW**.

### Batch 2 — Unused dependency cleanup

- Remove `gsap`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx` via npm (production dependencies).
- Remove `prettier` and, if confirmed, the redundant direct `eslint-plugin-jsx-a11y` dev declaration via npm; keep `@mdx-js/mdx`, `remark-gfm`, all Prisma packages, `dotenv`, `tsx`, `shadcn`, `tw-animate-css`, and `@playwright/test`.
- Do not hand-edit `package.json`/`package-lock.json`; let npm update lock and run `postinstall`/Prisma generation.
- Suggested commit: `chore: remove unused project dependencies`.
- Risk: **LOW** (verify `@types/mdx` and effective jsx-a11y rules; if either concern is unresolved, keep that package and split the commit).

### Batch 3 — QA scripts relocation and output repointing

- Move all seven root QA scripts to `scripts/qa/` (preserve filenames; optional shared `scripts/qa/lib/qa-paths.mjs` for base URL/output).
- Replace all `docs/stitch-review/...` output targets in the five `shots-*` scripts with OS-temp default + `QA_OUT_DIR`/argument override; ensure resolved path is printed. Never recreate `docs/stitch-review/`.
- Make `.env` lookup cwd-independent for the three admin scripts; preserve required env names `AUTH_SECRET`, `ADMIN_GITHUB_ID` without printing values.
- Update `docs/STITCH-RUNS.md` command references and top note; leave historical image paths as history. Optionally add npm wrappers later.
- Do not yet change admin mutation behavior in this batch (except any minimal path/cwd changes required to move safely); keep DB-mutating script out of automated tests.
- Suggested commit: `chore: organize QA scripts and use temporary screenshot output`.
- Risk: **MEDIUM** (mostly mechanical/path/doc coupling).

### Batch 4 — Admin QA safety hardening and lint cleanup

- `shots-admin-status.mjs`: gate/disable the `Save status` DB mutation by default (explicit opt-in only with isolated test DB); remove dead `previewSection`/`previewText` helper (fixes the line 71 lint warning); add `try/finally` browser/context cleanup; preserve non-mutating interactions and screenshots.
- `shots-admin-testimonials.mjs`: guard zero-row “Preview Sample” precondition; refuse/skip screenshot capture against non-isolated populated DBs; add a real assertion for Ctrl+K; print temp output path.
- Optionally convert existing `check-experience.mjs` logged checks into assertions in this batch or a later focused QA improvement.
- Verify default admin-script behavior cannot write to the database; any DB test must use an isolated local/test database.
- Suggested commit: `fix: make admin QA scripts non-mutating by default`.
- Risk: **HIGH** if tested against production/shared DB; **MEDIUM** with isolated verification.

### Batch 5 — Documentation synchronization

- Update `README.md`, `docs/STATUS.md`, `docs/TODO.md`, `AGENTS.md`, and `DESIGN.md` per section 4. Also update `docs/LAUNCH.md` sample-draft/87-test claims for consistency.
- Include the explicit `docs/TODO.md` 10.14 warning listing all three `src/lib/projects.ts` consumers and do not delete `src/lib/projects.ts`.
- Reflect actual package/script state after Batch 2/3/4; remove or restore the nonexistent sample-draft claims; align versions/test counts/stack/component names/routes; mark live DB/deployment/Lighthouse/Resend facts as unverified unless checked.
- Preserve historical DESIGN changelog and accurate privacy/accessibility/Prisma rules; do not edit `PROFILE.md`.
- Suggested commit: `docs: sync project documentation with current build and cleanup plan`.
- Risk: **LOW** (high editorial importance).

### Batch 6 — Agent skill deduplication

- After explicit owner confirmation that Cursor and Devin are not used on this repository, remove only `.cursor/skills/prisma-composer-core-concepts/SKILL.md`, `.cursor/skills/prisma-platform-core-concepts/SKILL.md`, `.devin/skills/prisma-composer-core-concepts/SKILL.md`, and `.devin/skills/prisma-platform-core-concepts/SKILL.md` (Option A: 4 files, 166,110 bytes).
- Keep `.agents/skills/` and `.claude/skills/` identical and untouched; do not use symlinks.
- Verify a fresh OpenCode session lists both Prisma skills; optionally verify each actually used tool. Decide separately whether the outdated Prisma skill content should be updated or removed later.
- Suggested commit: `chore: remove unused duplicated agent skill copies`.
- Risk: **LOW** if Cursor/Devin confirmed unused; **MEDIUM** overall until owner confirmation.

### Explicitly deferred (not in cleanup batches)

- Migrating/deleting `src/lib/projects.ts` (separate refactor requiring all three consumers and seed update).
- Modernizing or removing the Prisma skills based on their Prisma Platform 8/Composer targets (separate content/decision work).
- Adding a formal Playwright test runner/config, CI pipeline, or new packages.
- Deployment/live database/Resend/Lighthouse verification.

---

## 9. Validation Strategy

### Preflight and protected baseline (every batch)

1. Confirm `git status --short --branch` is clean and HEAD is the expected commit before editing.
2. Record SHA-256 hashes of active lanyard assets and confirm they remain:
   - `public/lanyard/card-front.png` — `a16b9b37d0f62a4ee167a56f7daad8448bd58e80dc4918529294ef98be9fb3f7`
   - `public/lanyard/card-back.png` — `d0b158ebb543e6aeeb034fc1f2a3df7b8ee45ffb48632e697964ef12c1a11311`
   - `public/lanyard/strap.svg` — `b4db15db74fea12d4cb927feba5b904b90c05f171cd24f46da4ba255c70a4917`
3. Record expected route manifest before build (currently 32 app-path entries; 24 static routes, 8 dynamic routes) and compare after build.
4. Review `git diff` before staging; ensure only the batch’s approved files changed.

### Universal gates after every batch

- `npx tsc --noEmit` — must exit 0.
- `npm run lint` — must exit 0 with 0 errors; the sole pre-existing warning should remain until Batch 4 removes it, then must be clean.
- `npm test` — currently 23 files / 204 tests must pass.
- `npm run build` — must pass; 26 static pages; route manifest must match baseline (32 app-path entries).
- Browser regression — run the existing 23-check external verifier against a local production server on a reserved port; require `pass=23 fail=0`, zero uncaught page errors, and no unexpected filtered console errors.
- Active lanyard asset hashes must remain unchanged; verify `docs/stitch-review/` does not appear; ensure no new untracked artifacts; `git status` clean after commit; stop if any check fails.

### Batch-specific gates

- **Batch 1 (CSS):** grep confirms zero references to removed tokens; sidebar mappings, `--heat-0/1/2`, other `--surface-*`, `project-tool-*`, `.glance-sheen`, typography, and animations untouched. Check both light/dark themes at 375/768/1280 plus reduced-motion final state and keyboard focus; no layout shift. Any screenshots go to temp, never `docs/stitch-review/`.
- **Batch 2 (dependencies):** use npm uninstall; run `npm ls --depth=0`, `npm ls @types/mdx @mdx-js/mdx`, `npm ls eslint-plugin-jsx-a11y`; inspect effective ESLint config (`npx eslint --print-config <file>`) to confirm jsx-a11y rules remain when direct declaration removed; run full gates; run isolated lanyard renderer in a fresh temp sandbox using the updated manifest to confirm `@playwright/test` still resolves and outputs match baseline.
- **Batch 3 (QA relocation):** `node --check`/ESLint on moved scripts; verify imports resolve from `scripts/qa/`; run safe public scripts (`check-contact`, `check-experience`, `shots-contact`, `shots-experience`) against a local server with temp output and confirm printed temp path, zero `docs/stitch-review/`, and no DB mutations; update/docs-link scan; do not run admin scripts against shared/production data.
- **Batch 4 (admin hardening):** inspect diffs for mutation gating and dead-code removal; confirm default invocation does not submit `Save status`; lint warning gone; `previewText` absent; use only an isolated local/test DB with matching throwaway secret if exercising auth paths; confirm browser/context closes on both success and error; temp output only; full gates.
- **Batch 5 (docs):** scan Markdown links for new broken local links; verify all version/test counts/component names against actual files; grep for stale `@next/mdx`, active `GSAP`, `87 tests`, sample-draft claims, and TODO 10.14 deletion instruction; privacy scan for phone/personal email/home address; confirm `PROFILE.md` and historical DESIGN entries preserved; no live operations claimed as verified without evidence.
- **Batch 6 (skills):** record hashes before; verify only `.cursor`/`.devin` copies removed, `.agents`/`.claude` hashes unchanged; start a fresh OpenCode session and confirm both skills are discoverable with no duplicate/shadowing warning; check other owner-confirmed active tools; no symlinks; full gates and clean `git status`.

### Stop and rollback rules

- Stop immediately on any typecheck/lint error, failing test, failed build, route-manifest mismatch, browser regression failure, unexpected asset hash change, unexpected diff, secret/private-data exposure, or recreated `docs/stitch-review/`.
- Fix forward only if within the approved batch; otherwise revert that batch’s changes before proceeding. Do not stack later batches on a failed verification.
- No push, merge, rebase of `main`, force-push, or publishing during cleanup.

---

## 10. Expected Benefits

- **Correct Playwright dependency boundary (already achieved, `160a6f2`):** renderer now imports the declared `@playwright/test` devDependency, matches all seven QA scripts, removes reliance on npm hoisting of transitive `playwright`, and remains behavior-identical in isolated verification while leaving active artwork untouched.
- **Leaner dependency manifest and lockfile:** removes four unused production declarations (`gsap`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`) plus unused `prettier` and the redundant direct `eslint-plugin-jsx-a11y` declaration (the plugin stays available transitively through `eslint-config-next`). Reduces install/audit/upgrade noise and removes misleading “installed stack” signals, without changing application runtime behavior or removing active Prisma/MDX/UI dependencies.
- **Cleaner CSS tokens:** removes three confirmed dead declarations (`--heat-3`, `--surface-sheen-a/b`) with zero theme/layout/typography/animation/gradient regression risk, while deliberately preserving the shadcn sidebar contract and all active heat/surface/tool/sheen styles.
- **Safer, maintainable QA tooling:** keeps all seven regression/visual capabilities, organizes them under `scripts/qa/`, moves screenshot output out of the repository to a clear temp/configured path (eliminating accidental `docs/stitch-review/` recreation and data-capture risk), adds configurable ports/cwd-safe env resolution, makes admin status checks non-mutating by default, and removes the last lint warning. The existing 23-check smoke verifier remains complementary.
- **Accurate, trustworthy documentation:** fixes the dangerous TODO 10.14 instruction that would break three live consumers of `src/lib/projects.ts`; removes nonexistent sample-draft claims; corrects stale 87-test count, GSAP/@next/mdx stack claims, version/test/status/component drift, and overstated accessibility/deployment claims. This directly supports the repository's honesty rank-2 rule and prevents future agents from following obsolete instructions.
- **Less skill duplication and discovery ambiguity:** Option A removes 166,110 bytes across 4 files (two redundant directories) while preserving OpenCode/Claude-compatible paths; it also removes duplicate-ID shadowing risk for OpenCode. If the owner later chooses a single canonical folder (Option B/C), total redundant savings rise to 249,165 bytes across 6 files; no risky symlinks are introduced.
- **Overall outcome:** modest tracked-size reduction (skills are the measurable tracked gain; CSS/docs are negligible bytes; dependency savings live mostly in untracked `node_modules`/lockfile) with substantially better maintainability, safety, dependency clarity, documentation honesty, and regression coverage. No portfolio behavior, visual design, routes, data, or existing functionality should change.

---

## Approval Gate

Batches 1–5 were approved by the owner and executed locally with full validation and separate commits. Batch 6 was not approved: Option A requires explicit owner confirmation that Cursor and Devin are unused. Do not remove any skill duplication without that confirmation. Do not push or merge. Details of executed batches and deferred items live in `docs/STATUS.md`.

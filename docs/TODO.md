# Home page 2.0 - The Working Paper (historical record)

> Historical planning checklist kept for the record. The inventory below is the Home 2.0 set at
> 2026-12-02; current home components are recorded in `DESIGN.md` 25.15. Current state lives in
> `docs/STATUS.md`; cleanup execution is tracked in `PHASE_3_CLEANUP_PLAN.md`.

> 2026-12-02: replaced the first-viewport home with the full Working Paper board. Built:
> `home-board`, `identity-card`, `current-card`, `proof-ledger`, `selected-work`,
> `project-card`, `pipeline`, `more-on-github`, `toolkit-section`, `record-section`,
> `contact-section`, `resume-action` and `src/lib/home.ts`. The old home components and
> `src/lib/identity.ts` were removed. `DESIGN.md` §25 was rewritten for the built board.

Source: `AGENTS.md`, `PROFILE.md`, `DESIGN.md` 1.3, 2.8, 3.2, 5.6, 5.7, 5.9, 6.5, 15.1, 19.3,
21, 25; `docs/HOME-REDESIGN-PLAN.md`.

## Build checklist

- [x] H0 Design-system sync and the plan in `docs/HOME-REDESIGN-PLAN.md`.
- [x] H1 Board, identity, current work and proof ledger.
- [x] H2 Selected work, two project cards, pipelines and the GitHub row.
- [x] H3 Toolkit and record sections.
- [x] H4 Contact card, conditional resume action and social links.
- [x] H5 Motion, responsive behavior and accessibility pass.
- [x] H6 Final verification and review: tsc, lint, 87 tests (suite size at that time; current
  suite: 23 files / 204 tests) and build pass; 320/375/768/1024/1280/1920 checked in both
  themes; reduced motion shows the final state; no commit at that time.
  Responsive fixes in this pass: project pair splits at 768px with a 2x2 FileFlow pipeline and
  one-column mechanics; identity meta is two columns (languages live only in the toolkit);
  project footers are pinned so both case-study links align.

## Carried over

- [ ] Resume: set `RESUME_URL` to a current PDF. Both resume actions stay hidden until then.
- [ ] Blog: no published post, so the home page has no writing section yet.
- [ ] Testimonials: none published, so `/testimonials` stays unlisted; it is a present `noindex`
  page until a published+consented quote exists.
- [ ] 10.14 (deferred refactor — do not delete `src/lib/projects.ts` yet) Move seed data into
  `prisma/` and remove `src/lib/projects.ts` only after migrating every live consumer:
  `prisma/seed.ts` (`projects`, `featuredProjects`), `src/components/home/selected-work.tsx`
  (`projectsIntro`) and `src/components/projects/projects-showcase.tsx` (`projectsIntro`).

---

## Phase 10 - SEO and launch (historical record; complete except deferred 10.14)

Source: `AGENTS.md`, `PROFILE.md`, `DESIGN.md` 2.7, 8.5, 10.4, 19, 21, 22.7; `docs/STATUS.md`.
Historical checklist from 2026-11-25; run `npx tsc --noEmit` before ticking an item.

## Step 1 - Plan (read-only)

- [x] 10.1 Read the required docs, audit the current SEO/launch state, report the Phase 10 plan; approved 2026-11-25 with defaults 1-6.

## Step 2 - Build (after "approved")

- [x] 10.2 Add site URL and SEO metadata helpers; add canonicals, OG/Twitter defaults and 120-160 char descriptions to every public page.
- [x] 10.3 Add `sitemap.ts`, `robots.ts`, pure sitemap tests and `/sitemap.xml` revalidation.
- [x] 10.4 Add the shared OG renderer, stable `/opengraph-image` and `/twitter-image` route handlers, and the Source Serif 4 asset.
- [x] 10.5 Add `icon.svg`, remove the default favicon, add viewport theme color + `ThemeColorSync`, and mount Vercel Analytics.
- [x] 10.6 Add Person JSON-LD, privacy checks and reject `mailto:` in MDX `safeHref`.
- [x] 10.7 Add `src/lib/resume.ts`, conditional resume CTAs and `RESUME_URL` in `.env.example`.
- [x] 10.8 Add `RouteFocus`, fix project-section labels and complete the accessibility audit.
- [x] 10.9 Create `docs/LAUNCH.md` with env, deploy, OAuth, Resend, Neon, resume, smoke-test and Lighthouse sections.
- [x] 10.10 Update `DESIGN.md`, `docs/STATUS.md` (< 60 lines) and this checklist.
- [x] 10.11 Run `npx tsc --noEmit`, lint, tests and build; smoke-test and revert a draft (historical run). Verified locally at the time: tsc/lint/tests/build pass; routes, OG images and sitemap/robots correct; the temporary test draft returned 200 when published and 404 after revert. No sample-draft fixture exists in the current repo.
- [x] 10.12 Record the manual Lighthouse and launch checklist results; Lighthouse recorded as not run. Local pre-deploy record added to `docs/LAUNCH.md`.
- [x] 10.13 Final review and report (historical). Final review at the time: diffs inspected for the new files; STATUS and LAUNCH recorded the local results; public privacy scan clean (outside tests/docs); resume PDF was absent locally/gitignored; no commits made during that phase.
- 10.14 moved to "Carried over" at the top of this file.

---

## Completed (previous phases)

- Phase 9 - Animation (Motion; GSAP was removed from the home page in Home 2.0 and later uninstalled) (see docs/STATUS.md).
- Phase 8 - Blog with MDX (see docs/STATUS.md).
- Phase 7 - Auth.js and the admin dashboard (see docs/STATUS.md).
- Phase 6 - Database with Prisma 7.10.1 + Neon (see docs/STATUS.md).


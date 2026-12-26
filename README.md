# Koushik C — Portfolio

Personal portfolio of Koushik C, an entry-level data analyst (SQL, Excel, Python) with an MBA in
Business Analytics. Built with Next.js App Router, it presents projects, experience, blog notes and
contact details through public pages and a protected admin dashboard.

All planned pages are implemented. `/testimonials` stays unlinked and `noindex` until a published,
consented quote exists. Deployment is not verified; see `docs/STATUS.md` for local verification and
launch blockers.

## Stack

- Next.js 16.4.6 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix, Nova)
- Motion, Three.js (home lanyard), Lenis, lucide-react, next-themes
- PostgreSQL (Neon), Prisma 7.10.1, Auth.js v5 beta (`next-auth`), Zod + React Hook Form
- `@mdx-js/mdx` + `remark-gfm` blog, Resend, Upstash Ratelimit, Vercel Analytics
- ESLint, Vitest, Playwright (`@playwright/test`; manual QA scripts in `scripts/qa/`)

## Run locally

1. `npm install` (runs `prisma generate` via `postinstall`).
2. Copy `.env.example` to `.env` and fill what you need: database (`DATABASE_URL` pooled,
   `DATABASE_URL_UNPOOLED` direct), Auth.js/GitHub OAuth, contact/rate limit, and optional
   `NEXT_PUBLIC_SITE_URL`/`RESUME_URL`. Never commit `.env` or secrets.
3. Use a local or test database, then run `npx prisma migrate deploy` (or
   `npx prisma migrate dev`) and optionally `npx prisma db seed`. Never seed or run QA scripts
   against production.
4. `npm run dev`, then open <http://localhost:3000>.

## Checks

Before committing:

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

Manual Playwright QA scripts are documented in `scripts/qa/README.md`. They need a local server and
local/test database; screenshots go to the OS temp directory by default and repo output is refused.

## Design

`DESIGN.md` documents tokens, contrast measurements, typography, spacing, motion and accessibility
rules. The site targets WCAG 2.2 AA; automated, keyboard and QA checks exist, while the manual
accessibility audit and Lighthouse run are pending.

## Contact

[GitHub](https://github.com/koushik-exe) · [LinkedIn](https://www.linkedin.com/in/koushik-c-data-analyst)

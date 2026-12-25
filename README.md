# Koushik C — Portfolio

Personal portfolio of Koushik C, an entry-level data analyst (SQL, Excel, Python) with an MBA in
Business Analytics. It shows projects, experience and how I work, in a quiet editorial design.

<!-- Add the live link after deploying: **Live site:** https://... -->

## Status

All planned pages and the admin dashboard are implemented. `/testimonials` exists but stays
unlinked and `noindex` until a real consented testimonial is published. See `docs/STATUS.md` for
the verified local state, launch blockers and deferred cleanup items. The site is not verified as
deployed; Lighthouse has not been run.

## Stack

- Next.js 16.4.6 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix, Nova)
- Motion, Three.js (home lanyard), Lenis, lucide-react, next-themes
- PostgreSQL (Neon) with Prisma 7.10.1, Auth.js v5 (`next-auth` beta), Zod + React Hook Form
- `@mdx-js/mdx` + `remark-gfm` for the blog (case studies are TSX components)
- Resend (contact email), Upstash Ratelimit, Vercel Analytics
- ESLint, Vitest, Playwright (`@playwright/test`, used by QA scripts in `scripts/qa/`)

## Run it locally

1. `npm install` (runs `prisma generate` through `postinstall`).
2. Copy `.env.example` to `.env` and fill the values needed by the features you run: database
   (`DATABASE_URL` pooled, `DATABASE_URL_UNPOOLED` direct), Auth.js + GitHub OAuth
   (`AUTH_SECRET`, `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `ADMIN_GITHUB_ID`), and contact/rate
   limit values (`CONTACT_EMAIL`, `CONTACT_FROM`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL`,
   `UPSTASH_REDIS_REST_TOKEN`). `NEXT_PUBLIC_SITE_URL` and `RESUME_URL` are optional.
3. Point `.env` at a local/test database, run `npx prisma migrate deploy` (or `migrate dev`),
   and optionally seed local demo data with `npx prisma db seed`. Never run seed against
   production.
4. `npm run dev`, then open http://localhost:3000.

Before committing, run:

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

Manual Playwright QA scripts and their safety controls are documented in `scripts/qa/README.md`.
Screenshots go to the OS temp directory by default and are refused inside the repository.

## Design

The design system is documented in `DESIGN.md`: color tokens with measured contrast ratios,
type scale, spacing, motion rules and accessibility rules. The site is designed to target
WCAG 2.2 AA; automated and keyboard checks exist, while the manual accessibility audit and
Lighthouse run remain pending.

## Contact

[GitHub](https://github.com/koushik-exe) · [LinkedIn](https://www.linkedin.com/in/koushik-c-data-analyst)
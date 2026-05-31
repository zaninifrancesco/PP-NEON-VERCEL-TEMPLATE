<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## TL;DR

Next.js 16 (App Router, RSC) + React 19 + TypeScript strict + Tailwind v4 + shadcn/ui (base-nova, Base UI) + Recharts + Drizzle ORM + Postgres (Neon) + Auth.js v5 (Credentials/JWT, single user) + Zod. Deploy Vercel/Docker. `src/` with `@/*` alias. Middleware lives in `src/proxy.ts` (renamed in Next 16). Single database.

## Key conventions

- **Middleware is `src/proxy.ts`**, not `middleware.ts` (Next 16 rename). One proxy file per project.
- TypeScript strict, no `any`.
- Server Components by default; `'use client'` only for hooks, interactivity, Recharts.
- DB access only in Server Components / Server Actions. Use the Drizzle query builder, no raw SQL (except one-off `scripts/*.sql`).
- Monetary values stored as integer cents. Months as `"YYYY-MM"` strings.
- No obvious narrative comments.

## Where things live

- `src/lib/db/` — `index.ts` (postgres.js client, `prepare: false`), `schema.ts`, `queries.ts`
- `src/lib/auth/index.ts` — Auth.js v5 config (Credentials + JWT)
- `src/lib/actions.ts` — Server Actions
- `src/lib/utils.ts` — `cn()` + helpers
- `src/app/api/auth/[...nextauth]/route.ts` — Auth.js handlers
- `src/components/ui/` — shadcn primitives; `src/components/charts/` — Recharts wrappers
- `drizzle/` — drizzle-kit migration output

## Scripts

`npm run dev | build | start | lint` · `npm run db:push | db:generate | db:migrate | db:studio`

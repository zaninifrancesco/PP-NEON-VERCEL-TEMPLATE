# Copilot / AI agent instructions

> Adapt this file per project. It describes the starter template's stack and conventions.

## ⚠️ Next.js 16

This project uses **Next.js 16** (App Router, React Server Components). It has breaking
changes vs older versions — APIs, file structure, and conventions differ. Consult
`node_modules/next/dist/docs/` before writing Next.js code. **Middleware is now `src/proxy.ts`**, not `middleware.ts`.

## Stack

- **Runtime/lang**: TypeScript 5 strict (target ES2017, `moduleResolution: bundler`, alias `@/* → ./src/*`), Node 20+.
- **Framework**: Next.js 16, App Router, RSC by default.
- **UI**: Tailwind CSS v4 (`@tailwindcss/postcss`, no `tailwind.config.*`), shadcn/ui (`base-nova` style, neutral base color, CSS variables in `src/app/globals.css`), Base UI (`@base-ui/react`) primitives, `lucide-react` icons. Recharts 3 wrapped in `src/components/charts/`. Fonts: Geist, IBM Plex Sans, Google Sans Code.
- **DB**: Postgres (Neon in prod with pooler). Drizzle ORM + drizzle-kit (`postgresql`). Driver `postgres` (postgres.js) with `{ prepare: false }`. Schema `src/lib/db/schema.ts`, client `src/lib/db/index.ts`, queries `src/lib/db/queries.ts`, migrations in `./drizzle/`. Single database.
- **Auth**: Auth.js / NextAuth v5. JWT sessions (24h, hourly sliding renewal). Single-user Credentials provider (`ADMIN_EMAIL` / `ADMIN_PASSWORD`). Config `src/lib/auth/index.ts`. `@auth/drizzle-adapter` tables in schema for future use.
- **Validation**: Zod 4 (forms, server actions, env).
- **Package manager**: npm.
- **Lint**: ESLint 9 flat config (`eslint.config.mjs`), `eslint-config-next`.

## Conventions

- TypeScript strict, **no `any`**.
- Server Components by default; `'use client'` only when needed (hooks, interactivity, Recharts).
- DB access only in Server Components / Server Actions. Use the Drizzle query builder, no raw SQL (except one-off `scripts/*.sql`).
- Monetary values as **integer cents**. Months as **`"YYYY-MM"`** strings.
- No obvious narrative comments.

## Structure

```
src/
  app/            App Router (pages, layouts, api/, login/)
  components/ui/  shadcn primitives
  components/charts/  Recharts wrappers
  lib/auth/       NextAuth config
  lib/db/         drizzle client, schema, queries
  lib/actions.ts  Server Actions
  lib/utils.ts    cn() + helpers
  types/          shared types
  proxy.ts        route protection (NextAuth)
drizzle/          drizzle-kit output
scripts/          one-off SQL migrations
```

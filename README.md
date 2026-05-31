# Next.js + Neon + Vercel — starter template

Personal-project starter so the setup and DB wiring don't need to be redone each time.
Single-user, deploys to Vercel with a Neon Postgres database.

## Stack

| Area        | Choice |
|-------------|--------|
| Language    | TypeScript 5 (strict), Node 20+ |
| Framework   | Next.js 16 (App Router, RSC), React 19 |
| Styling     | Tailwind CSS v4, shadcn/ui (`base-nova`, Base UI), lucide-react |
| Charts      | Recharts 3 (`src/components/charts/`) |
| Database    | Postgres (Neon) · Drizzle ORM + drizzle-kit · postgres.js (`prepare: false`) |
| Auth        | Auth.js / NextAuth v5 — Credentials, JWT, single user |
| Validation  | Zod 4 |
| Lint        | ESLint 9 (flat config) |
| Deploy      | Vercel (zero-config), Docker, or self-hosted Node |

> **Next.js 16**: middleware is `src/proxy.ts` (not `middleware.ts`). See [`AGENTS.md`](AGENTS.md).

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run db:push              # push the schema to your database
npm run dev
```

Generate an auth secret with `openssl rand -base64 32` and set `AUTH_SECRET`.
Set `ADMIN_EMAIL` / `ADMIN_PASSWORD` for the single login.

### Environment variables

See [`.env.example`](.env.example): `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.

## Scripts

| Script | Action |
|--------|--------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run db:push` | Push schema to the database (drizzle-kit) |
| `npm run db:generate` | Generate SQL migrations |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Open Drizzle Studio |

## Structure

```
src/
  app/                 App Router (pages, layouts, api/, login/)
    api/auth/[...nextauth]/route.ts
    login/page.tsx
    layout.tsx · page.tsx · globals.css
  components/ui/        shadcn primitives
  components/charts/    Recharts wrappers
  lib/
    auth/index.ts       NextAuth config
    db/                 index.ts · schema.ts · queries.ts
    actions.ts          Server Actions
    utils.ts            cn() + helpers
  types/                shared types
  proxy.ts              route protection (NextAuth)
drizzle/                drizzle-kit output
scripts/                one-off SQL migrations
```

## Using this as a template

**Step-by-step guide for a new project: [`USAGE.md`](USAGE.md).** In short:

1. Replace the example table in `src/lib/db/schema.ts` with your own.
2. Run `npm run db:push` (or generate + migrate).
3. Build your pages under `src/app/`. Everything except `/login` is auth-protected by `src/proxy.ts`.

## Deploy

Push to GitHub and import on Vercel. Set the same env vars as `.env.local`, plus
`AUTH_TRUST_HOST=true`. Use Neon's pooled connection string for `DATABASE_URL`.

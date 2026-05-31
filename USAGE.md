# Come avviare un nuovo progetto da questo template

Guida passo-passo per partire da zero. Tempo stimato: ~10 minuti.

---

## 1. Crea il repo dal template

Su GitHub: apri questo repo → **Use this template** → **Create a new repository**.
(Se il bottone non c'è: Settings → spunta *Template repository*.)

Poi clona e installa:

```bash
git clone <url-del-nuovo-repo>
cd <nuovo-repo>
npm install
```

> Il nome del progetto in `package.json` è ancora quello del template: cambialo
> (campo `"name"`, solo minuscole, no spazi).

## 2. Crea il database su Neon

1. [neon.tech](https://neon.tech) → nuovo progetto.
2. Copia la **connection string pooled** (quella con `-pooler` nell'host).
3. Tienila da parte per il punto 3.

> Neon offre branching gratuito: comodo se in futuro vuoi un DB separato per
> staging/test. Questo template parte con **un solo DB** per semplicità.

## 3. Configura le variabili d'ambiente

```bash
cp .env.example .env.local
```

Compila `.env.local`:

| Variabile | Come ottenerla |
|-----------|----------------|
| `DATABASE_URL` | La connection string pooled di Neon (punto 2) |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `AUTH_TRUST_HOST` | Lascia `true` |
| `ADMIN_EMAIL` | L'email con cui farai login |
| `ADMIN_PASSWORD` | La password con cui farai login |

`.env.local` è in `.gitignore`: non finisce mai su GitHub.

## 4. Definisci lo schema del DB

Apri [`src/lib/db/schema.ts`](src/lib/db/schema.ts):

- Le tabelle **Auth.js** (`users`, `accounts`, ...) puoi lasciarle: servono solo se
  in futuro passi a OAuth o a sessioni su DB. Con il login single-user a JWT non sono
  usate.
- **Sostituisci la tabella `transactions`** (è solo un esempio) con le tue tabelle.
  Ricorda le convenzioni: importi in **centesimi interi**, mesi come stringhe **`"YYYY-MM"`**.

Aggiorna anche [`src/lib/db/queries.ts`](src/lib/db/queries.ts) e
[`src/types/index.ts`](src/types/index.ts) di conseguenza (o cancellali e rifalli).

Poi spingi lo schema sul database:

```bash
npm run db:push
```

(In alternativa, flusso con migrazioni versionate: `npm run db:generate` poi `npm run db:migrate`.)

Per ispezionare i dati: `npm run db:studio`.

## 5. Avvia in locale

```bash
npm run dev
```

Vai su `http://localhost:3000`:
- Vieni rediretto a `/login` (tutto è protetto tranne `/login`).
- Accedi con `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- Vedi la dashboard d'esempio.

## 6. Costruisci l'app

- Nuove pagine in `src/app/` → sono **protette di default** dal [`src/proxy.ts`](src/proxy.ts).
  Per rendere pubblica una pagina, aggiorna la logica in `proxy.ts`.
- Server Component di default; `'use client'` solo per hook/interattività/Recharts.
- Accesso al DB **solo** in Server Component o Server Action (`src/lib/actions.ts`).
- Componenti UI: `npx shadcn@latest add <nome>`. Grafici: wrapper in `src/components/charts/`.
- Aggiorna [`src/app/layout.tsx`](src/app/layout.tsx) con il titolo/metadata del progetto.

## 7. Deploy su Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → importa il repo GitHub.
2. In **Settings → Environment Variables** inserisci le **stesse** variabili di `.env.local`
   (`DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
3. Deploy. Vercel rileva Next.js da solo (zero-config).

> Lo schema in produzione: esegui `npm run db:push` puntando al `DATABASE_URL` di prod,
> oppure usa il flusso di migrazioni.

---

## Checklist rapida

- [ ] Repo creato dal template, `npm install`
- [ ] `package.json` → nome aggiornato
- [ ] DB Neon creato, connection string pooled copiata
- [ ] `.env.local` compilato (`DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`)
- [ ] `schema.ts` adattato + `npm run db:push`
- [ ] `npm run dev` → login funziona
- [ ] Deploy Vercel con le env

## Riferimenti

- Stack e convenzioni: [`AGENTS.md`](AGENTS.md) · [`README.md`](README.md)
- Istruzioni per agenti AI: [`.github/copilot-instructions.md`](.github/copilot-instructions.md)

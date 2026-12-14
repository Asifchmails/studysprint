# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes. The PRD and tickets are in this repo (created by /to-spec and /to-tickets).

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Commands

npm run dev | npm test | npm run lint | npm run build

Run one test file: `npx vitest run src/lib/study.test.ts`. Filter by name: `npm test -- -t "rejects an empty name"`. Node.js 20.9 or later is necessary.

## Architecture

Data flows in one direction: page or form → server action → domain check → database. Each layer has one job.

- `src/lib/study.ts` — Pure domain logic. It has no framework and no database. Each check is a function that gives back a `ValidationResult` union (`{ ok: true, value }` or `{ ok: false, error }`). All tests go against this file. Put new business rules here.
- `src/lib/db.ts` — The only module that speaks to Supabase. It starts with `import "server-only"`. `getClient()` reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` at call time and throws if they are not set. Never import this file from a client component.
- `src/app/actions.ts` — Server actions (`"use server"`). Each action reads the `FormData`, calls a `study.ts` check, calls a `db.ts` function, then calls `revalidatePath`. It gives back a state object (for example `{ error, name }`) that the form shows again.
- `src/app/*.tsx` — Pages are async server components that read data with `db.ts` and use `export const dynamic = "force-dynamic"`. Interactive forms are separate files that start with `"use client"` and use `useActionState`.

Database (`supabase/schema.sql`): two tables, `decks` and `cards`, with a `box smallint` (1–5, the Leitner box) and `on delete cascade` from card to deck. There is no migration tool. Run the SQL file one time by hand in the Supabase SQL editor. Row Level Security is ON with no policies, so only the secret key (the `service_role`) can read or write. The app has no login; all visitors share all data.

`AGENTS.md` holds a Next.js block that `next dev` writes again automatically. This Next.js version has breaking changes, so read `node_modules/next/dist/docs/` before you write Next.js code.

## Rules

- One ticket at a time. Show a plan and wait for approval before coding.
- Write tests first for all logic. Never delete or weaken a test to make it pass.
- Secrets only from process.env. Never print or commit .env files.
- SUPABASE_SECRET_KEY is server-only: use it only in server code, never in client components.
- Validate input on the server: card front and back are required, max 200 characters.
- Ask before adding any new npm package.
- Keep files under ~200 lines. Prefer simple, readable code.
- Never run `git add` or `git commit`. The user reviews all changes, then stages and commits them manually. This applies even when a skill says to commit.
- Write all explanations to the user in ASD-STE100 Simplified Technical English.

## Agent skills

### Issue tracker

Issues are local Markdown files, not GitHub Issues. The spec is `docs/PRD.md`. Each ticket is one file: `docs/tickets/NN-<slug>.md`, numbered in build order. Put the triage label in a `Status:` line at the top of the ticket.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

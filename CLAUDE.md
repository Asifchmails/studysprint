# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes. The PRD and tickets are in this repo (created by /to-spec and /to-tickets).

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Commands

npm run dev | npm test | npm run lint | npm run build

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

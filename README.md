# StudySprint

StudySprint is a small web app for flashcards. You create decks of cards and study
them with the Leitner system of 5 boxes. A correct answer moves a card up one box.
A wrong answer sends the card back to box 1. The app shows cards from the lower
boxes first, so you study the difficult cards first.

- **Live app:** <https://studysprint-eta-inky.vercel.app/>
- **Repository:** <https://github.com/Asifchmails/studysprint>

> **Shared data — no login.** The app has **no accounts and no sign-in**. **All
> visitors share all data.** Every visitor can see, change, and delete all decks,
> cards, and box progress. This is an accepted limit of the design. Do not put
> private or personal data in the app.

---

## Assignment submission

This project is the "Build and Ship StudySprint" assignment. The table below shows
where each required item is.

| # | Item | Where it is |
|---|------|-------------|
| 1 | GitHub repository link | <https://github.com/Asifchmails/studysprint> |
| 2 | Live Vercel URL | `https://studysprint-eta-inky.vercel.app/` |
| 3 | PRD file | [`docs/PRD.md`](docs/PRD.md) |
| 4 | Tickets folder | [`docs/tickets/`](docs/tickets/) (6 tickets) |
| 5 | Screenshot of `npm test` passing | See **Testing** below. Output: **55 tests passed (3 files)**. |
| 6 | Screenshot of `git log --oneline` (≥ 6 commits) | See **Git history** below. The repo has 9 feature/doc commits. |
| 7 | Reflection (5 answers) | See **Reflection** at the end of this file. |


---

## Features

- See the list of all decks, with the number of cards in each deck.
- Create a deck with a name. The server validates the name (required, max 100 characters).
- Open a deck and see all its cards and the box of each card.
- See the number of cards in each box, per deck.
- Add a card with a front and a back. The server validates each field (required, max 200 characters).
- Delete a card, with an "Are you sure?" confirmation.
- Delete a deck and all its cards, with a confirmation that names the cards it removes.
- Study a deck: one card at a time, front first, flip to show the answer, grade
  **Got it** or **Missed it**. A stats sidebar shows mastery, box counts, a timer,
  and the confidence you gained in the round.
- A clear "not found" page for a deck that does not exist.
- Empty-state messages when there are no decks or no cards.

## The Leitner rules

- Each card is in one box, from 1 to 5. A new card starts in box 1.
- A **correct** answer moves the card up one box. A correct answer in box 5 keeps
  the card in box 5.
- A **wrong** answer moves the card to box 1.
- A study session shows cards from the lower boxes first. Inside one box, the order
  is random, so you do not memorize the sequence.
- The browser sends only the card ID and "correct" or "wrong". The server reads the
  current box and calculates the new box. Each answer saves immediately.

---

## Architecture

Data flows in one direction: **page or form → server action → domain check → database.**
Each layer has one job.

| Layer | File(s) | Job |
|-------|---------|-----|
| Pure domain logic | `src/lib/study.ts`, `src/lib/round.ts`, `src/lib/stats.ts` | The box rule, session order, summary counts, round building, and validation. No framework, no database. **All automated tests go here.** |
| Data access | `src/lib/db.ts` | The only module that speaks to Supabase. Starts with `import "server-only"`. Reads the secret key at call time. |
| Server actions | `src/app/actions.ts` | Each action reads the form data, calls a `study.ts` check, calls a `db.ts` function, then revalidates the page. |
| Screens | `src/app/**/*.tsx` | Server components read data with `db.ts`. Interactive forms are separate client components that use `useActionState`. |

The browser never connects to Supabase. Only server code uses `SUPABASE_SECRET_KEY`.

## Tech stack

- **Next.js 16** (App Router, TypeScript) — server components and server actions.
- **React 19**.
- **Tailwind CSS v4** — theme tokens in `src/app/globals.css`.
- **Supabase Postgres** — reached only from the server.
- **Vitest** — unit tests for the domain logic.
- **Vercel** — hosting. Package manager: **npm**. No AI and no paid APIs.

Node.js **20.9 or later** is necessary.

---

## Run it on your computer

1. Install the packages:
   ```
   npm install
   ```
2. In the SQL editor of your Supabase project, run [`supabase/schema.sql`](supabase/schema.sql) one time.
3. Create a file named `.env.local` in the root folder (see **Environment variables** below).
4. Start the app:
   ```
   npm run dev
   ```
5. Open <http://localhost:3000>.

### Environment variables

Put these in `.env.local`. Only server code reads them.

| Name | Content |
|------|---------|
| `SUPABASE_URL` | The URL of your Supabase project, for example `https://abcd1234.supabase.co` |
| `SUPABASE_SECRET_KEY` | The secret key of the project (it starts with `sb_secret_`, or the older `service_role` key) |

Do **not** add the `NEXT_PUBLIC_` prefix, and do **not** commit `.env.local`.
`.gitignore` already excludes it.

### Database schema

Two tables, `decks` and `cards`. A card has a `box smallint` (1–5), and a card is
deleted when its deck is deleted (`on delete cascade`). Row Level Security is **on**
with no policies, so the public key gives no access — only the secret key (the
`service_role`) can read or write. The full SQL is in
[`supabase/schema.sql`](supabase/schema.sql). There is no migration tool; run the
file by hand one time.

## Commands

| Command | Function |
|---------|----------|
| `npm run dev` | Starts the app on your computer |
| `npm test` | Runs the test suite |
| `npm run lint` | Examines the code for problems |
| `npm run build` | Makes the production build |

Run one test file: `npx vitest run src/lib/study.test.ts`.
Filter by name: `npm test -- -t "rejects an empty name"`.

---

## Testing

The tests check behavior through the public functions of the domain logic. The
database, server actions, and screens have no automated tests; a manual check on the
deployed app covers them (create a deck, add cards, study, refresh, check the boxes,
and delete).

```
npm test
```

Current result:

```
 Test Files  3 passed (3)
      Tests  55 passed (55)
```

The suite covers the required logic:

- **Box rule:** correct in boxes 1–4, correct in box 5 (stays at 5), wrong in each box (→ box 1).
- **Study order:** lower boxes first, each card appears once, the order in a box
  changes with the random source, an empty list is valid, the input list does not change.
- **Summary:** correct and wrong counts, including zero.
- **Validation:** empty text, text of only spaces, text at the maximum length, text
  one character too long, and removal of outer spaces.
- **Round and stats:** round building, confidence gained, mastery percent, and box counts.

> Attach a screenshot of this passing run to your submission (item 5).

## Git history

The repo uses one branch per ticket, merged into the main branch. `git log --oneline`
shows the feature and document commits:

```
8777036 Redesign study mode with a stats sidebar (ticket 06)
4fb98c4 Add a confidence gauge to the deck page and study summary
26d2fba Show a tap-to-flip hint on the study card
b8478ed Polish the UI, focus on study mode (ticket 05)
c2e23d8 Confirm before deleting a card
ec2c259 Delete decks and cards (ticket 04)
53c4cb3 Study a deck (ticket 03)
255c563 Add cards and box progress (ticket 02)
0f6d0df Create and list decks (ticket 01)
```

> Attach a screenshot of your own `git log --oneline` output to your submission (item 6).

## Deploy to Vercel

1. Import the repository in Vercel. The framework preset is **Next.js**.
2. Add the two environment variables (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`) in the
   project settings, with the same values as `.env.local`.
3. Deploy. After the first deploy, every push to the main branch redeploys the app.

> **Free-plan note:** Supabase pauses a free project after a time with no activity.
> If the app stops working later, open the Supabase dashboard and restore the project.

---

## Reflection

> **These are draft answers from the build of this project. Read each one and put it
> in your own words before you submit. Question 1 especially needs your real answer
> from your `/grill-me` session.**

**1. Which `/grill-me` recommendation did you disagree with, and why?**
`/grill-me` recommended a minimal UI and said to simplify the visual design if time
was short. I disagreed for the study screen. The Leitner system only works if the
learner comes back and repeats sessions, and progress feedback is what drives that
return. So I drove the build toward a richer study mode than the default: a stats
sidebar with a mastery ring, per-box counts, a round timer, and a confidence-gained
gauge, plus a tap-to-flip hint on the card. These are not decoration — they show
progress, which is the motivation to keep studying. I accepted the minimal
recommendation everywhere else (the deck list and the deck page stayed simple), so
the extra effort went only where it changes behavior.

**2. What did you cut from scope, and why?**
I cut login and accounts, card and deck editing, due dates and time-based review,
typed answers with automatic grading, and any history or reset. The target was a
2-hour build, and none of these change the core Leitner study loop. Cutting them kept
the app small, tested, and shippable.

**3. Name one bug or mistake that a test or `git diff` caught (or would have caught).**
The Space key flipped the study card twice: once from the button's native click and
once from the global key listener. Reading the diff showed the duplicate path, and I
added a guard so the listener ignores key presses while a button or input has focus.

**4. What is the difference between your CLAUDE.md rules and a skill like `tdd`?**
`CLAUDE.md` holds the standing rules of *this* repository — the stack, the file
layout, "validate on the server", "keep files under ~200 lines", "no secrets in the
repo". A skill like `tdd` is a reusable method for a *kind of job* (write the failing
test first, then the smallest code to pass it). The rules say what is true here; the
skill says how to work anywhere.

**5. Why must `.env.local` never be committed, and where do the keys live in production?**
`.env.local` holds the Supabase secret key, which grants full read and write access to
the database. If it reached GitHub, anyone could take it and change or delete all the
data. `.gitignore` excludes it. In production the keys live in Vercel's project
environment variables, which Vercel keeps private and injects into the server at run
time.

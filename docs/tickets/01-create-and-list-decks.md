# 01: Create and list decks on the deployed app

**Status:** ready-for-agent

**Spec:** `docs/PRD.md` (user stories 1-5, 33, 35)

**Blocked by:** None (can start immediately)

**What to build:** A visitor opens the app on Vercel without a login, creates a deck, and sees it in the deck list with its number of cards. This ticket also sets up the project, the test tool, and the full database schema, so that later tickets only add behavior.

## Acceptance criteria

- [ ] The deck list shows each deck with its name and number of cards.
- [ ] The deck list shows a message when there are no decks.
- [ ] A user can create a deck, and it appears in the list immediately.
- [ ] The server removes outer spaces from the deck name, then rejects an empty name or a name longer than 100 characters. The user sees a clear error.
- [ ] Two decks can have the same name.
- [ ] Tests for deck name validation were written first: empty, only spaces, 100 characters, 101 characters, and removal of outer spaces.
- [ ] The repo contains one SQL file that creates both tables as the spec describes: box default 1, box limit 1 to 5, cards deleted with their deck, and Row Level Security on with no policies.
- [ ] Only server code uses `SUPABASE_SECRET_KEY`. The build fails if a client component imports the data access module.
- [ ] The deck list shows current data on Vercel, not data from build time.
- [ ] The README explains the setup, names the necessary environment variables without their values, and states that all visitors share all data.
- [ ] `npm test`, `npm run lint`, and `npm run build` pass.
- [ ] The app works at its Vercel URL.

## Work for the user

- [ ] Create a Supabase project and run the SQL file in its SQL editor.
- [ ] Set the environment variables in `.env.local` and in Vercel. Do not paste them in the chat.
- [ ] Approve the npm packages in the plan before installation.
- [ ] Connect the repo to Vercel and deploy it.

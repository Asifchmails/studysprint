# StudySprint

StudySprint is a small web app for flashcards. You create decks of cards and study them with 5 Leitner boxes.

## Shared data

The app has no login. **All visitors share all data.** Each visitor can see and change all decks, cards, and box progress. Do not add private data.

## Setup

You need Node.js 20.9 or later and a Supabase project.

1. Install the packages: `npm install`
2. Open the SQL editor of your Supabase project and run `supabase/schema.sql` one time.
3. Create a file with the name `.env.local` in the root folder. Set the environment variables in it.
4. Start the app: `npm run dev`
5. Open <http://localhost:3000>.

## Environment variables

| Name | Content |
|---|---|
| `SUPABASE_URL` | The URL of your Supabase project |
| `SUPABASE_SECRET_KEY` | The secret key of your Supabase project |

Only server code uses these variables. Do not add the `NEXT_PUBLIC_` prefix, and do not commit `.env.local`.

## Commands

| Command | Function |
|---|---|
| `npm run dev` | Starts the app on your computer |
| `npm test` | Runs the tests |
| `npm run lint` | Examines the code for problems |
| `npm run build` | Makes the production build |

## Deploy to Vercel

1. Import the repo in Vercel.
2. Set the two environment variables in the project settings.
3. Deploy the project.

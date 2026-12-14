import Link from "next/link";
import { listDecks } from "@/lib/db";
import { CreateDeckForm } from "./create-deck-form";
import { DeleteDeckButton } from "./delete-deck-button";

// Read the decks on each request, not at build time.
export const dynamic = "force-dynamic";

export default async function DeckListPage() {
  const decks = await listDecks();

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <p className="mt-2 mb-8 text-slate-600">
        All visitors share the same decks. Do not add private data.
      </p>

      <CreateDeckForm />

      <h2 className="mt-10 mb-3 text-xl font-semibold">Decks</h2>
      {decks.length === 0 ? (
        <p className="text-slate-600">
          There are no decks. Create a deck to start.
        </p>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
          {decks.map((deck) => (
            <li
              key={deck.id}
              className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50"
            >
              <Link
                href={`/decks/${deck.id}`}
                className="flex min-w-0 flex-1 items-center justify-between gap-4"
              >
                <span className="min-w-0 break-words text-indigo-700">
                  {deck.name}
                </span>
                <span className="shrink-0 text-slate-600">
                  {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
                </span>
              </Link>
              <DeleteDeckButton deckId={deck.id} deckName={deck.name} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

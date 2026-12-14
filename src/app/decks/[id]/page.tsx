import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { confidenceScore, countCardsByBox } from "@/lib/study";
import { ConfidenceGauge } from "../../confidence-gauge";
import { AddCardForm } from "./add-card-form";
import { DeleteCardButton } from "./delete-card-button";

// Read the deck and cards on each request, not at build time.
export const dynamic = "force-dynamic";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);
  const boxCounts = countCardsByBox(cards.map((card) => card.box));
  const score = confidenceScore(cards.map((card) => card.box));
  const hasCards = cards.length > 0;

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/" className="text-indigo-700 hover:underline">
        ← All decks
      </Link>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
        {hasCards ? (
          <Link
            href={`/decks/${deck.id}/study`}
            className="shrink-0 rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800"
          >
            Study
          </Link>
        ) : (
          <span
            aria-disabled="true"
            title="Add a card to study this deck."
            className="shrink-0 cursor-not-allowed rounded-md bg-slate-300 px-4 py-2 font-medium text-white"
          >
            Study
          </span>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-xl font-semibold">Progress</h2>
      <div className="mb-4 rounded-2xl border border-slate-200 bg-white py-4">
        <ConfidenceGauge score={score} />
      </div>
      <ul className="grid grid-cols-5 gap-2 text-center">
        {boxCounts.map((count, index) => (
          <li
            key={index}
            className="rounded-md border border-slate-200 bg-white py-3"
          >
            <div className="text-sm text-slate-600">Box {index + 1}</div>
            <div className="text-xl font-semibold">{count}</div>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 mb-3 text-xl font-semibold">Add a card</h2>
      <AddCardForm deckId={deck.id} />

      <h2 className="mt-10 mb-3 text-xl font-semibold">Cards</h2>
      {cards.length === 0 ? (
        <p className="text-slate-600">
          There are no cards. Add a card to start.
        </p>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
          {cards.map((card) => (
            <li key={card.id} className="flex items-start gap-4 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="break-words font-medium">{card.front}</p>
                <p className="break-words text-slate-600">{card.back}</p>
              </div>
              <span className="shrink-0 text-sm text-slate-600">
                Box {card.box}
              </span>
              <DeleteCardButton
                deckId={deck.id}
                cardId={card.id}
                cardFront={card.front}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

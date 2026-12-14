import Link from "next/link";
import { notFound } from "next/navigation";
import { randomUUID } from "crypto";
import { getDeck, listCards } from "@/lib/db";
import { orderForSession } from "@/lib/study";
import { StudySession } from "./study-session";

// Read the deck and cards on each request, not at build time.
export const dynamic = "force-dynamic";

export default async function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);

  if (cards.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10">
        <Link
          href={`/decks/${deck.id}`}
          className="text-indigo-700 hover:underline"
        >
          ← {deck.name}
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Nothing to study</h1>
        <p className="mt-2 text-slate-600">
          This deck has no cards. Add a card first.
        </p>
      </main>
    );
  }

  // Set the order one time for this session. A refresh or "Study again"
  // makes a new request, so the order and the boxes are current again.
  const ordered = orderForSession(cards, Math.random);
  const token = randomUUID();

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href={`/decks/${deck.id}`}
        className="text-indigo-700 hover:underline"
      >
        ← {deck.name}
      </Link>
      <StudySession cards={ordered} token={token} />
    </main>
  );
}

import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p className="mt-2 text-slate-600">
        This deck does not exist. It may have been deleted, or the link may be
        incorrect.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-indigo-700 hover:underline"
      >
        ← All decks
      </Link>
    </main>
  );
}

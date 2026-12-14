"use client";

import Link from "next/link";

// The end-of-round screen.
export function RoundSummary({
  gotIt,
  missed,
  confidence,
  deckId,
  onNextRound,
}: {
  gotIt: number;
  missed: number;
  confidence: number;
  deckId: string;
  onNextRound: () => void;
}) {
  const sign = confidence > 0 ? `+${confidence}` : String(confidence);

  return (
    <section className="mx-auto max-w-md text-center">
      <h1 className="text-3xl font-bold">Round complete</h1>
      <p className="mt-4 text-lg text-slate-700">
        <span className="font-semibold text-green-700">{gotIt} got it</span>,{" "}
        <span className="font-semibold text-red-700">{missed} missed</span>,{" "}
        confidence <span className="font-semibold">{sign}</span>
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          onClick={onNextRound}
          className="min-h-[48px] rounded-xl bg-[#2E4A6B] px-6 py-3 font-medium text-white shadow-sm hover:opacity-90"
        >
          Next round
        </button>
        <Link
          href={`/decks/${deckId}`}
          className="min-h-[48px] rounded-xl border border-slate-300 px-6 py-3 font-medium text-slate-700 hover:bg-slate-100"
        >
          Back to deck
        </Link>
      </div>
    </section>
  );
}

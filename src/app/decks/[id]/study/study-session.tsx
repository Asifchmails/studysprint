"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { recordAnswerAction } from "../../../actions";
import { summarize, type Grade } from "@/lib/study";

type StudyCard = { id: string; front: string; back: string; box: number };

export function StudySession({
  cards,
  token,
}: {
  cards: StudyCard[];
  token: string;
}) {
  const router = useRouter();
  const [order, setOrder] = useState(cards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Grade[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A new request (refresh or "Study again") sends a new token. Start a
  // new session with the new order and boxes.
  const seenToken = useRef(token);
  useEffect(() => {
    if (seenToken.current === token) return;
    seenToken.current = token;
    setOrder(cards);
    setIndex(0);
    setRevealed(false);
    setResults([]);
    setError(null);
  }, [token, cards]);

  async function answer(grade: Grade) {
    if (saving) return;
    setSaving(true);
    setError(null);
    const result = await recordAnswerAction(order[index].id, grade);
    setSaving(false);

    if (result.status === "error") {
      setError("The answer was not saved. Try again.");
      return;
    }
    // "ok": count the answer. "gone": the card was deleted, so skip it.
    if (result.status === "ok") setResults((prev) => [...prev, grade]);
    setRevealed(false);
    setIndex((prev) => prev + 1);
  }

  if (index >= order.length) {
    const { correct, wrong } = summarize(results);
    return (
      <section className="mt-6">
        <h1 className="text-3xl font-bold">Session complete</h1>
        <dl className="mt-6 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md border border-slate-200 bg-white py-4">
            <dt className="text-sm text-slate-600">Correct</dt>
            <dd className="text-2xl font-semibold text-green-700">{correct}</dd>
          </div>
          <div className="rounded-md border border-slate-200 bg-white py-4">
            <dt className="text-sm text-slate-600">Wrong</dt>
            <dd className="text-2xl font-semibold text-red-700">{wrong}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => router.refresh()}
          className="mt-6 rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800"
        >
          Study again
        </button>
      </section>
    );
  }

  const card = order[index];

  return (
    <section className="mt-6">
      <p className="text-sm text-slate-600">
        {index + 1} of {order.length}
      </p>

      <div className="mt-3 rounded-md border border-slate-200 bg-white p-6">
        <p className="text-xl font-medium break-words">{card.front}</p>
        {revealed && (
          <p className="mt-4 border-t border-slate-200 pt-4 break-words text-slate-700">
            {card.back}
          </p>
        )}
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-4 rounded-md bg-slate-800 px-4 py-2 font-medium text-white hover:bg-slate-900"
        >
          Show answer
        </button>
      ) : (
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => answer("correct")}
            disabled={saving}
            className="rounded-md bg-green-700 px-4 py-2 font-medium text-white hover:bg-green-800 disabled:opacity-60"
          >
            Correct
          </button>
          <button
            type="button"
            onClick={() => answer("wrong")}
            disabled={saving}
            className="rounded-md bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800 disabled:opacity-60"
          >
            Wrong
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}

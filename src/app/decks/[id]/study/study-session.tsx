"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { recordAnswerAction } from "../../../actions";
import { summarize, type Grade } from "@/lib/study";
import { FlipCard } from "./flip-card";
import { ProgressBar } from "./progress-bar";
import { AnswerButtons } from "./answer-buttons";
import { SessionSummary } from "./session-summary";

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
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Grade[]>([]);
  const [finalBoxes, setFinalBoxes] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const done = index >= order.length;

  // A new request (refresh or "Study again") sends a new token. Start a
  // new session with the new order and the new boxes.
  const seenToken = useRef(token);
  useEffect(() => {
    if (seenToken.current === token) return;
    seenToken.current = token;
    setOrder(cards);
    setIndex(0);
    setFlipped(false);
    setResults([]);
    setFinalBoxes([]);
    setError(null);
  }, [token, cards]);

  const flip = useCallback(() => {
    if (!saving) setFlipped((value) => !value);
  }, [saving]);

  // Space flips the card. preventDefault stops the page from scrolling.
  // If a button or input has focus, let it handle Space itself, so the
  // card button does not flip twice and the grade buttons still work.
  useEffect(() => {
    if (done) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.code !== "Space") return;
      const tag = document.activeElement?.tagName;
      if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") return;
      event.preventDefault();
      flip();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [done, flip]);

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
    // "ok": count the answer and keep its new box for the confidence
    // gauge. "gone": the card was deleted, so skip it.
    if (result.status === "ok") {
      setResults((prev) => [...prev, grade]);
      setFinalBoxes((prev) => [...prev, result.box]);
    }
    setFlipped(false);
    setIndex((prev) => prev + 1);
  }

  if (done) {
    const { correct, wrong } = summarize(results);
    return (
      <SessionSummary
        gotIt={correct}
        missed={wrong}
        boxes={finalBoxes}
        onStudyAgain={() => router.refresh()}
      />
    );
  }

  const card = order[index];

  return (
    <section className="mx-auto max-w-lg">
      <ProgressBar current={index + 1} total={order.length} box={card.box} />

      <div className="mt-6">
        <FlipCard
          front={card.front}
          back={card.back}
          flipped={flipped}
          onFlip={flip}
        />
      </div>

      <div className="mt-6 min-h-[48px]">
        {flipped ? (
          <AnswerButtons
            onGotIt={() => answer("correct")}
            onMissed={() => answer("wrong")}
            disabled={saving}
          />
        ) : (
          <p className="text-center text-sm text-slate-500">
            Tap the card or press Space to see the answer.
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-center text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}

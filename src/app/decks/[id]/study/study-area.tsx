"use client";

import { FlipCard } from "./flip-card";
import { AnswerButtons } from "./answer-buttons";

// The right panel while studying: the top bar, the card, and the buttons.
export function StudyArea({
  deckName,
  front,
  back,
  position,
  total,
  flipped,
  saving,
  error,
  onFlip,
  onReveal,
  onGotIt,
  onMissed,
}: {
  deckName: string;
  front: string;
  back: string;
  position: number;
  total: number;
  flipped: boolean;
  saving: boolean;
  error: string | null;
  onFlip: () => void;
  onReveal: () => void;
  onGotIt: () => void;
  onMissed: () => void;
}) {
  return (
    <div className="mx-auto max-w-[900px]">
      <p className="mb-4 text-sm text-slate-600">
        Deck: <span className="font-medium">{deckName}</span>
        <span className="mx-2">·</span>
        Card: {position}/{total}
      </p>
      <FlipCard front={front} back={back} flipped={flipped} onFlip={onFlip} />
      <div className="mt-6">
        <AnswerButtons
          flipped={flipped}
          onReveal={onReveal}
          onGotIt={onGotIt}
          onMissed={onMissed}
          disabled={saving}
        />
      </div>
      {error && (
        <p role="alert" className="mt-3 text-center text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

// The grade buttons. They show only after the card is flipped, so the
// user sees the answer first. The labels are friendly; the Leitner
// logic behind them does not change.
export function AnswerButtons({
  onGotIt,
  onMissed,
  disabled,
}: {
  onGotIt: () => void;
  onMissed: () => void;
  disabled: boolean;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onMissed}
        disabled={disabled}
        className="min-h-[48px] flex-1 rounded-xl bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-red-700 disabled:opacity-60"
      >
        Missed it
      </button>
      <button
        type="button"
        onClick={onGotIt}
        disabled={disabled}
        className="min-h-[48px] flex-1 rounded-xl bg-green-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-green-700 disabled:opacity-60"
      >
        Got it
      </button>
    </div>
  );
}

"use client";

// Before the flip: a wide "Reveal Answer" button. After the flip: the
// "Missed it" and "Got it" grade buttons (keys 1 and 2).
export function AnswerButtons({
  flipped,
  onReveal,
  onGotIt,
  onMissed,
  disabled,
}: {
  flipped: boolean;
  onReveal: () => void;
  onGotIt: () => void;
  onMissed: () => void;
  disabled: boolean;
}) {
  if (!flipped) {
    return (
      <button
        type="button"
        onClick={onReveal}
        className="min-h-[48px] w-full rounded-xl bg-[#2E4A6B] px-6 py-3 text-base font-medium text-white shadow-sm hover:opacity-90"
      >
        Reveal Answer
      </button>
    );
  }

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onMissed}
        disabled={disabled}
        className="min-h-[48px] flex-1 rounded-xl bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-red-700 disabled:opacity-60"
      >
        Missed it <span className="text-white/70">(1)</span>
      </button>
      <button
        type="button"
        onClick={onGotIt}
        disabled={disabled}
        className="min-h-[48px] flex-1 rounded-xl bg-green-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-green-700 disabled:opacity-60"
      >
        Got it <span className="text-white/70">(2)</span>
      </button>
    </div>
  );
}

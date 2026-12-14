"use client";

// A fixed-size study card. It turns in 3D when flipped. The size does
// not change with the text length; long text scrolls inside the face.
export function FlipCard({
  front,
  back,
  flipped,
  onFlip,
}: {
  front: string;
  back: string;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={flipped ? "Flip to the question" : "Flip to the answer"}
      className="flip-card mx-auto block h-[220px] w-[340px] cursor-pointer md:h-[300px] md:w-[480px]"
    >
      <div className={`flip-inner ${flipped ? "is-flipped" : ""}`}>
        <Face label="Question" text={front} hint="Tap to flip" />
        <Face label="Answer" text={back} back />
      </div>
    </button>
  );
}

function Face({
  label,
  text,
  back = false,
  hint,
}: {
  label: string;
  text: string;
  back?: boolean;
  hint?: string;
}) {
  return (
    <div
      className={`flip-face ${back ? "flip-face-back" : ""} flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md`}
    >
      <span className="text-xs font-medium tracking-wide text-slate-400 uppercase">
        {label}
      </span>
      <div className="flex flex-1 items-center justify-center overflow-auto">
        <p className="text-center text-xl break-words md:text-2xl">{text}</p>
      </div>
      {hint && (
        <span className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <span aria-hidden="true">↻</span>
          {hint}
        </span>
      )}
    </div>
  );
}

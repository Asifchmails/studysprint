"use client";

// A big centred study card. It turns in 3D when flipped. Both faces are
// the same size, so the text length does not change the layout.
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
      className="flip-card mx-auto block h-[300px] w-full max-w-[900px] cursor-pointer md:h-[360px]"
    >
      <div className={`flip-inner ${flipped ? "is-flipped" : ""}`}>
        <Face kind="Question" text={front} />
        <Face kind="Answer" text={back} back />
      </div>
    </button>
  );
}

function Face({
  kind,
  text,
  back = false,
}: {
  kind: string;
  text: string;
  back?: boolean;
}) {
  return (
    <div
      className={`flip-face ${back ? "flip-face-back" : ""} flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg`}
    >
      <div className="bg-[#7F93A6] px-4 py-2 text-sm font-medium text-white">
        {kind}
      </div>
      <div className="flex flex-1 items-center justify-center overflow-auto p-8">
        <p className="text-center text-2xl break-words md:text-3xl">{text}</p>
      </div>
    </div>
  );
}

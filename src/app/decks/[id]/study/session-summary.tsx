"use client";

import { confidenceScore } from "@/lib/study";
import { ConfidenceGauge } from "../../../confidence-gauge";

// The end-of-session screen.
export function SessionSummary({
  gotIt,
  missed,
  boxes,
  onStudyAgain,
}: {
  gotIt: number;
  missed: number;
  boxes: number[];
  onStudyAgain: () => void;
}) {
  return (
    <section className="mx-auto max-w-md text-center">
      <h1 className="text-3xl font-bold">Session complete</h1>
      <p className="mt-4 text-lg text-slate-700">
        <span className="font-semibold text-green-700">{gotIt} got it</span>,{" "}
        <span className="font-semibold text-red-700">{missed} missed</span>
      </p>
      <div className="mt-6">
        <ConfidenceGauge score={confidenceScore(boxes)} />
      </div>
      <button
        type="button"
        onClick={onStudyAgain}
        className="mt-8 min-h-[48px] rounded-xl bg-accent px-6 py-3 text-base font-medium text-white shadow-sm hover:opacity-90"
      >
        Study again
      </button>
    </section>
  );
}

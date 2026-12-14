// Shows the time spent in the round as mm:ss.
export function RoundTimer({ seconds }: { seconds: number }) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <p className="text-center text-sm text-white/80">
      This Round:{" "}
      <span className="font-mono text-base font-medium text-white">
        {mm}:{ss}
      </span>
    </p>
  );
}

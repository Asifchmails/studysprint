export type AnswerOutcome = "right" | "wrong";
export type DotStatus = "pending" | "current" | AnswerOutcome;

const ROUND_SIZE = 10;
const GAIN_RANGE = 50;

// Build one round: the lowest boxes first, at most `size` cards. The sort
// is stable, so cards in the same box keep their input order. The input
// list is not changed.
export function buildRound<T extends { box: number }>(
  cards: T[],
  size: number = ROUND_SIZE,
): T[] {
  return [...cards].sort((a, b) => a.box - b.box).slice(0, size);
}

// A -50 to 50 score for one round: all right is 50, all wrong is -50,
// half and half is 0, no answers is 0.
export function confidenceGained(results: AnswerOutcome[]): number {
  if (results.length === 0) return 0;
  let right = 0;
  let wrong = 0;
  for (const result of results) {
    if (result === "right") right += 1;
    else wrong += 1;
  }
  return Math.round(((right - wrong) / results.length) * GAIN_RANGE);
}

// The state of the dot for card `i`: its result if answered, "current"
// if it is the active card, else "pending".
export function dotStatus(
  i: number,
  current: number,
  results: AnswerOutcome[],
): DotStatus {
  if (i < results.length) return results[i];
  if (i === current) return "current";
  return "pending";
}

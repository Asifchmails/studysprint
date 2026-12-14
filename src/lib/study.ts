const MAX_DECK_NAME_LENGTH = 100;
const MAX_CARD_TEXT_LENGTH = 200;
const BOX_COUNT = 5;

export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateDeckName(input: string): ValidationResult {
  const value = input.trim();
  if (value === "") return { ok: false, error: "Enter a deck name." };
  if (value.length > MAX_DECK_NAME_LENGTH) {
    return {
      ok: false,
      error: `The deck name must have ${MAX_DECK_NAME_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value };
}

export function validateCardText(
  label: "front" | "back",
  input: string,
): ValidationResult {
  const value = input.trim();
  if (value === "") return { ok: false, error: `Enter the ${label}.` };
  if (value.length > MAX_CARD_TEXT_LENGTH) {
    return {
      ok: false,
      error: `The ${label} must have ${MAX_CARD_TEXT_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value };
}

// Count the cards in each of the 5 boxes. Index 0 is box 1.
// A box with no cards has a count of 0.
export function countCardsByBox(boxes: number[]): number[] {
  const counts = new Array<number>(BOX_COUNT).fill(0);
  for (const box of boxes) {
    if (box >= 1 && box <= BOX_COUNT) counts[box - 1] += 1;
  }
  return counts;
}

export type Grade = "correct" | "wrong";

// A correct answer moves the card up one box, but not past box 5.
// A wrong answer sends the card back to box 1.
export function nextBox(box: number, grade: Grade): number {
  if (grade === "wrong") return 1;
  return Math.min(box + 1, BOX_COUNT);
}

// Give back a new list for a session: lower boxes first, and a random
// order inside each box. The input list does not change. The `random`
// source is an argument, so a test can make the order repeatable.
export function orderForSession<T extends { box: number }>(
  cards: T[],
  random: () => number,
): T[] {
  const result: T[] = [];
  for (let box = 1; box <= BOX_COUNT; box++) {
    const group = cards.filter((card) => card.box === box);
    shuffle(group, random);
    result.push(...group);
  }
  return result;
}

// Fisher-Yates shuffle. It changes the given array in place.
function shuffle<T>(list: T[], random: () => number): void {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
}

export function summarize(grades: Grade[]): {
  correct: number;
  wrong: number;
} {
  let correct = 0;
  let wrong = 0;
  for (const grade of grades) {
    if (grade === "correct") correct += 1;
    else wrong += 1;
  }
  return { correct, wrong };
}

// A 0-100 score for how well a deck is known. Each box maps from box 1
// (0) to box 5 (100); the score is the average over all cards, rounded.
// An empty deck returns 0.
export function confidenceScore(boxes: number[]): number {
  if (boxes.length === 0) return 0;
  const total = boxes.reduce(
    (sum, box) => sum + ((box - 1) / (BOX_COUNT - 1)) * 100,
    0,
  );
  return Math.round(total / boxes.length);
}

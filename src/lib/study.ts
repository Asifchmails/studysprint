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

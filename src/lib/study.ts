const MAX_DECK_NAME_LENGTH = 100;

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

import { describe, expect, it } from "vitest";
import {
  confidenceScore,
  countCardsByBox,
  nextBox,
  orderForSession,
  summarize,
  validateCardText,
  validateDeckName,
} from "./study";

// A random source that gives back the numbers in order, then repeats.
// It lets the shuffle be repeatable in a test.
function sequence(values: number[]): () => number {
  let i = 0;
  return () => values[i++ % values.length];
}

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      error: "Enter a deck name.",
    });
  });

  it("rejects a name with only spaces", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      error: "Enter a deck name.",
    });
  });

  it("removes outer spaces and keeps inner spaces", () => {
    expect(validateDeckName("  French  verbs ")).toEqual({
      ok: true,
      value: "French  verbs",
    });
  });

  it("accepts a name of 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckName("a".repeat(101))).toEqual({
      ok: false,
      error: "The deck name must have 100 characters or fewer.",
    });
  });

  it("does not count outer spaces in the length", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });
});

describe("validateCardText", () => {
  for (const label of ["front", "back"] as const) {
    describe(`the ${label}`, () => {
      it("rejects empty text", () => {
        expect(validateCardText(label, "")).toEqual({
          ok: false,
          error: `Enter the ${label}.`,
        });
      });

      it("rejects text with only spaces", () => {
        expect(validateCardText(label, "   ")).toEqual({
          ok: false,
          error: `Enter the ${label}.`,
        });
      });

      it("accepts text of 200 characters", () => {
        const text = "a".repeat(200);
        expect(validateCardText(label, text)).toEqual({
          ok: true,
          value: text,
        });
      });

      it("rejects text of 201 characters", () => {
        expect(validateCardText(label, "a".repeat(201))).toEqual({
          ok: false,
          error: `The ${label} must have 200 characters or fewer.`,
        });
      });

      it("removes outer spaces and keeps inner spaces", () => {
        expect(validateCardText(label, "  to  be ")).toEqual({
          ok: true,
          value: "to  be",
        });
      });

      it("does not count outer spaces in the length", () => {
        const text = "a".repeat(200);
        expect(validateCardText(label, `  ${text}  `)).toEqual({
          ok: true,
          value: text,
        });
      });
    });
  }
});

describe("countCardsByBox", () => {
  it("gives five zeros for an empty deck", () => {
    expect(countCardsByBox([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts the cards in each box", () => {
    expect(countCardsByBox([1, 1, 3, 5, 5, 5])).toEqual([2, 0, 1, 0, 3]);
  });
});

describe("nextBox", () => {
  it("moves a correct card up one box in boxes 1 to 4", () => {
    expect(nextBox(1, "correct")).toBe(2);
    expect(nextBox(2, "correct")).toBe(3);
    expect(nextBox(3, "correct")).toBe(4);
    expect(nextBox(4, "correct")).toBe(5);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, "correct")).toBe(5);
  });

  it("moves a wrong card to box 1 from any box", () => {
    expect(nextBox(1, "wrong")).toBe(1);
    expect(nextBox(2, "wrong")).toBe(1);
    expect(nextBox(3, "wrong")).toBe(1);
    expect(nextBox(4, "wrong")).toBe(1);
    expect(nextBox(5, "wrong")).toBe(1);
  });
});

describe("orderForSession", () => {
  const cards = [
    { id: "a", box: 3 },
    { id: "b", box: 1 },
    { id: "c", box: 1 },
    { id: "d", box: 5 },
    { id: "e", box: 1 },
  ];
  const boxesOf = (list: { box: number }[]) => list.map((c) => c.box);
  const idsOf = (list: { id: string }[]) => list.map((c) => c.id).sort();

  it("puts lower boxes first", () => {
    const result = orderForSession(cards, sequence([0]));
    expect(boxesOf(result)).toEqual([1, 1, 1, 3, 5]);
  });

  it("keeps every card exactly one time", () => {
    const result = orderForSession(cards, sequence([0.1, 0.7, 0.3]));
    expect(idsOf(result)).toEqual(["a", "b", "c", "d", "e"]);
    expect(result).toHaveLength(cards.length);
  });

  it("changes the order inside a box when the random source changes", () => {
    const first = orderForSession(cards, sequence([0]));
    const second = orderForSession(cards, sequence([0.99]));
    expect(first.map((c) => c.id)).not.toEqual(second.map((c) => c.id));
  });

  it("gives back an empty list for an empty deck", () => {
    expect(orderForSession([], sequence([0]))).toEqual([]);
  });

  it("does not change the input list", () => {
    const input = [...cards];
    const copy = cards.map((c) => ({ ...c }));
    orderForSession(input, sequence([0.5]));
    expect(input).toEqual(copy);
  });
});

describe("summarize", () => {
  it("counts correct and wrong answers", () => {
    expect(summarize(["correct", "wrong", "correct"])).toEqual({
      correct: 2,
      wrong: 1,
    });
  });

  it("gives zero counts for no answers", () => {
    expect(summarize([])).toEqual({ correct: 0, wrong: 0 });
  });
});

describe("confidenceScore", () => {
  it("gives 0 when every card is in box 1", () => {
    expect(confidenceScore([1, 1, 1])).toBe(0);
  });

  it("gives 100 when every card is in box 5", () => {
    expect(confidenceScore([5, 5])).toBe(100);
  });

  it("gives 50 for a box 1 and a box 5 card", () => {
    expect(confidenceScore([1, 5])).toBe(50);
  });

  it("gives 0 for an empty deck", () => {
    expect(confidenceScore([])).toBe(0);
  });

  it("rounds the average", () => {
    // box 1 -> 0, box 2 -> 25; average 12.5 rounds to 13.
    expect(confidenceScore([1, 2])).toBe(13);
  });
});

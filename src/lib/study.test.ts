import { describe, expect, it } from "vitest";
import { countCardsByBox, validateCardText, validateDeckName } from "./study";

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

import { describe, expect, it } from "vitest";
import { validateDeckName } from "./study";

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

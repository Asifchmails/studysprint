import { describe, expect, it } from "vitest";
import { boxCounts, masteryPercent } from "./stats";

describe("boxCounts", () => {
  it("gives zero for every box of an empty deck", () => {
    expect(boxCounts([])).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });

  it("counts the cards in each box", () => {
    const cards = [
      { box: 1 },
      { box: 1 },
      { box: 3 },
      { box: 5 },
      { box: 5 },
      { box: 5 },
    ];
    expect(boxCounts(cards)).toEqual({ 1: 2, 2: 0, 3: 1, 4: 0, 5: 3 });
  });
});

describe("masteryPercent", () => {
  it("gives 0 when every card is in box 1", () => {
    expect(masteryPercent([{ box: 1 }, { box: 1 }])).toBe(0);
  });

  it("gives 100 when every card is in box 5", () => {
    expect(masteryPercent([{ box: 5 }, { box: 5 }])).toBe(100);
  });

  it("gives 0 for an empty deck", () => {
    expect(masteryPercent([])).toBe(0);
  });

  it("rounds to one decimal place", () => {
    // boxes 1 and 2 -> (0 + 25) / 2 = 12.5
    expect(masteryPercent([{ box: 1 }, { box: 2 }])).toBe(12.5);
    // boxes 1, 1, 2 -> (0 + 0 + 25) / 3 = 8.333... -> 8.3
    expect(masteryPercent([{ box: 1 }, { box: 1 }, { box: 2 }])).toBe(8.3);
  });
});

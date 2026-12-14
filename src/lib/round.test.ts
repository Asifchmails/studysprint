import { describe, expect, it } from "vitest";
import { buildRound, confidenceGained, dotStatus } from "./round";

describe("buildRound", () => {
  const cards = [
    { id: "a", box: 3 },
    { id: "b", box: 1 },
    { id: "c", box: 5 },
    { id: "d", box: 1 },
    { id: "e", box: 2 },
  ];

  it("puts the lowest boxes first", () => {
    const result = buildRound(cards);
    expect(result.map((c) => c.box)).toEqual([1, 1, 2, 3, 5]);
  });

  it("keeps the input order within the same box (stable)", () => {
    const result = buildRound(cards);
    const boxOne = result.filter((c) => c.box === 1).map((c) => c.id);
    expect(boxOne).toEqual(["b", "d"]);
  });

  it("takes at most the round size, lowest boxes first", () => {
    const many = Array.from({ length: 14 }, (_, i) => ({
      id: String(i),
      box: ((i * 7) % 5) + 1,
    }));
    const result = buildRound(many, 10);
    expect(result).toHaveLength(10);
    const boxes = result.map((c) => c.box);
    const sorted = [...boxes].sort((x, y) => x - y);
    expect(boxes).toEqual(sorted);
  });

  it("returns all cards when there are fewer than the size", () => {
    expect(buildRound(cards, 10)).toHaveLength(5);
  });

  it("does not change the input list", () => {
    const copy = cards.map((c) => ({ ...c }));
    buildRound(cards);
    expect(cards).toEqual(copy);
  });

  it("gives an empty round for an empty deck", () => {
    expect(buildRound([])).toEqual([]);
  });
});

describe("confidenceGained", () => {
  it("gives 50 when every answer is right", () => {
    expect(confidenceGained(["right", "right", "right"])).toBe(50);
  });

  it("gives -50 when every answer is wrong", () => {
    expect(confidenceGained(["wrong", "wrong"])).toBe(-50);
  });

  it("gives 0 for half right and half wrong", () => {
    expect(confidenceGained(["right", "wrong"])).toBe(0);
  });

  it("gives 0 for no answers", () => {
    expect(confidenceGained([])).toBe(0);
  });

  it("rounds the value", () => {
    // (2 - 1) / 3 * 50 = 16.67 -> 17
    expect(confidenceGained(["right", "right", "wrong"])).toBe(17);
  });
});

describe("dotStatus", () => {
  const results = ["right", "wrong"] as const;

  it("shows the result for an answered card", () => {
    expect(dotStatus(0, 2, [...results])).toBe("right");
    expect(dotStatus(1, 2, [...results])).toBe("wrong");
  });

  it("marks the current card", () => {
    expect(dotStatus(2, 2, [...results])).toBe("current");
  });

  it("marks a later card as pending", () => {
    expect(dotStatus(3, 2, [...results])).toBe("pending");
  });
});

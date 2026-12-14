const BOX_COUNT = 5;

export type BoxCounts = Record<1 | 2 | 3 | 4 | 5, number>;

// Count the cards in each of the 5 boxes, as an object keyed 1 to 5.
export function boxCounts(cards: { box: number }[]): BoxCounts {
  const counts: BoxCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const card of cards) {
    if (card.box >= 1 && card.box <= BOX_COUNT) {
      counts[card.box as 1 | 2 | 3 | 4 | 5] += 1;
    }
  }
  return counts;
}

// A 0-100 mastery percent for the deck: each box maps from box 1 (0) to
// box 5 (100), averaged over all cards, rounded to one decimal place.
// An empty deck is 0.
export function masteryPercent(cards: { box: number }[]): number {
  if (cards.length === 0) return 0;
  const total = cards.reduce(
    (sum, card) => sum + ((card.box - 1) / (BOX_COUNT - 1)) * 100,
    0,
  );
  return Math.round((total / cards.length) * 10) / 10;
}

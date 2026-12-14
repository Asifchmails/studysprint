Redesign study mode with a stats sidebar and a flip card. Use the two
attached screenshots as LAYOUT references only (don't copy the logo,
icons or branding).

== LAYOUT ==
Two panels: a dark navy sidebar on the left (#2E4A6B, white text,
~300px wide) and the study area on the right (light background #F7F8FA).
On phones (<768px), the sidebar becomes a compact strip above the card
with a "Stats" button that opens the full sidebar as a drawer.

== SIDEBAR: HEADER ==
- A back arrow to the deck list, then the deck name.
- Two tabs: "This Round" | "Overall". The active tab has an underline.
  "This Round" is the default.

== TAB 1: THIS ROUND ==
A round = up to 10 cards, taken lowest box first.
1. Confidence Gained gauge
   - SVG semicircle arc, gradient purple (#8B1E8F) to blue (#1E9BD7),
     labels "-50" on the left and "50" on the right, caption "Confidence Gained".
   - A needle pivoting at the centre bottom: -50 = fully left, 0 = up,
     50 = fully right. Animate it smoothly after each answer.
   - value = round((gotIt - missed) / roundSize * 50)
2. Card dots: one circle per card in the round, stacked vertically.
   Grey = not answered, white with a glow = current card,
   green = got it, red = missed.
3. Round timer: "This Round:" with an mm:ss timer that starts at the
   first card and stops at the end of the round.

== TAB 2: OVERALL ==
1. Mastery ring: an SVG circular progress ring with the % in the centre
   and the label "Mastery".
   mastery = average of (box - 1) / 4 * 100, rounded to 1 decimal.
2. "Confidence by Box": 5 horizontal bars for boxes 1–5. The fill is
   count / total cards, and the count is shown on the right.
   Colours: 1 red, 2 orange, 3 yellow, 4 light green, 5 green.
3. "Cards rated in round: X / 10" at the bottom.
Bars and the ring animate to their new values after each answer.

== STUDY AREA ==
- Top bar: "Deck: <name>   Card: 5/17".
- A big centred white card (max ~900px wide) with a slate header strip
  (#7F93A6). The question is shown in large, centred text.
- Clicking the card, pressing Space or clicking "Reveal Answer" flips it
  with a 3D rotateY animation (~0.5s) to show the answer.
- A wide rounded "Reveal Answer" button below the card. After the flip
  it is replaced by "Missed it" (red) and "Got it" (green). Keyboard:
  1 = missed, 2 = got it.
- After each answer: update the Leitner box (existing logic, saved to the
  database), update the dots, gauge, bars and ring, then load the next
  card unflipped.
- End of round: a summary ("7 got it, 3 missed, confidence +20") with
  "Next round" and "Back to deck" buttons.
- Empty deck: a friendly message with a link to add cards.

== LOGIC (pure functions, with Vitest tests) ==
lib/round.ts
- buildRound(cards, size = 10): lowest box first, max 10 cards
- confidenceGained(results): all right → 50, all wrong → -50,
  half and half → 0, empty → 0
- dotStatus(i, current, results) → "pending" | "current" | "right" | "wrong"
lib/stats.ts
- boxCounts(cards) → { 1..5: count }
- masteryPercent(cards): all box 1 → 0, all box 5 → 100, empty → 0

== RULES ==
- Keep round state in React. No database schema changes.
- Don't change the Leitner rules. Keep all existing tests passing.
- SVG and Tailwind only, no chart libraries.
- Respect prefers-reduced-motion (no flip or needle animation there).
- Tap targets at least 44px. Test at 375px wide.

Plan first: list the components (StudySidebar, RoundTabs,
ConfidenceGauge, CardDots, RoundTimer, MasteryRing, BoxBars, FlipCard,
AnswerButtons, RoundSummary), then wait for my OK before coding.
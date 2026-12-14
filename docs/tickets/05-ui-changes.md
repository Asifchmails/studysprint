Implement ticket 4: polish the UI, focusing on study mode.

Visual direction: calm study app. Warm off-white background (#FAF7F2),
one strong accent colour (deep indigo #4338CA), rounded corners,
soft shadows, a clean sans-serif font with large readable text.

Study mode:
- Show one flashcard at a time, centred, with a fixed size
  (about 340x220px on a phone, 480x300px on desktop) so every card
  looks the same, whatever the text length.
- The front shows the question. Clicking or tapping the card flips it
  with a 3D flip animation (CSS rotateY, about 0.5s) to show the answer
  on the back. Pressing Space also flips it.
- The "Got it" (green) and "Missed it" (red) buttons appear only after
  the card is flipped, so the user has to see the answer first.
- "Got it" calls the existing Leitner logic (box + 1, max 5).
  "Missed it" sends the card to box 1. Then the next card loads,
  unflipped.
- Show progress at the top ("Card 3 of 10") and a small badge with
  the card's current box ("Box 2").
- When the deck is finished, show a summary screen
  ("7 got it, 3 missed") with a "Study again" button.
- Empty deck: show a friendly message and a link to add cards.

Other pages: deck list as cards in a grid, and a simple add-card form
with a 200-character counter on the front and back.

It must work on a phone screen (test at 375px wide), and buttons need
to be big enough to tap. Respect prefers-reduced-motion: skip the flip
animation there.

Don't change the Leitner logic or the database code, and keep all
existing tests passing.

Plan first: list the components (e.g. FlipCard, StudySession,
ProgressBar, AnswerButtons, SessionSummary) and wait for my OK
before coding.


Add a "Confidence" gauge to the deck page and the study summary screen.

Logic (put it in a pure function in lib/, with Vitest tests):
- confidenceScore(boxes: number[]) returns 0–100:
  average of (box - 1) / 4 * 100, rounded.
- Empty deck returns 0.
- Tests: all box 1 → 0, all box 5 → 100, [1,5] → 50, [] → 0.

UI (component ConfidenceGauge, SVG only, no chart library):
- Semicircle arc from left (0) to right (100) with a gradient
  from purple (#8B1E8F) to blue (#1E9BD7), thick rounded stroke.
- A needle pivoting from the centre bottom, rotated by the score
  (0 = -90deg, 100 = +90deg), with a smooth CSS transition when
  the score changes.
- Labels "0" and "100" under the arc ends, the score number in
  the middle, and the caption "Confidence" below.
- Use the app's existing colours and fonts, about 220px wide,
  responsive on phones.
- Respect prefers-reduced-motion.

Get the box values from the cards already loaded for the deck
(no new database columns). Don't change the Leitner logic.
Plan first, then build.
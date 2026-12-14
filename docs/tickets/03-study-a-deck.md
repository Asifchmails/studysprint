# 03: Study a deck

**Status:** ready-for-agent

**Spec:** `docs/PRD.md` (user stories 16-32)

**Blocked by:** 02 (Add cards and see box progress)

**What to build:** A user starts a session from the deck page and sees each card one time, with lower boxes first. For each card, the user reads the front, shows the answer, and grades it. The app saves each box change immediately and shows a summary at the end.

## Acceptance criteria

### Logic (tests written first)

- [ ] A correct answer moves a card up one box. A card in box 5 stays in box 5.
- [ ] A wrong answer moves a card from any box to box 1.
- [ ] The session order puts lower boxes first, with a random order in each box. Each card appears exactly one time, and the input list does not change.
- [ ] The order function receives its source of random numbers as an argument, so that tests are repeatable.
- [ ] The summary counts correct and wrong answers, including zero.

### Session

- [ ] The deck page has a "Study" button. It is disabled when the deck has no cards.
- [ ] A direct link to the study page of an empty deck shows a message, not an error.
- [ ] The study page shows only the front at first. "Show answer" shows the back and the "Correct" and "Wrong" buttons.
- [ ] The study page shows the position in the session, for example "3 of 10".
- [ ] The order is set one time, at the start, and does not change during the session.
- [ ] The summary shows the number of correct and wrong answers.
- [ ] "Study again" starts a new session in an order that uses the new boxes.

### Save

- [ ] The browser sends only the card ID and "correct" or "wrong". The server validates both and calculates the new box.
- [ ] The next card appears only after the save is successful. The answer buttons are disabled during the save.
- [ ] If the save fails, the app shows an error, stays on the same card, and lets the user try again.
- [ ] If the card does not exist now, the app skips it and does not count it in the summary.
- [ ] After a page refresh, a new session starts, and the saved box changes stay.
- [ ] The deck page shows the new boxes after a session.
- [ ] `npm test`, `npm run lint`, and `npm run build` pass.

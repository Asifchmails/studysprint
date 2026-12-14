# 02: Add cards and see box progress

**Status:** ready-for-agent

**Spec:** `docs/PRD.md` (user stories 8-13, 15, 34)

**Blocked by:** 01 (Create and list decks on the deployed app)

**What to build:** A user opens a deck from the deck list, adds cards to it, and sees the progress of the deck: the box of each card and the number of cards in each box.

## Acceptance criteria

- [ ] A user can open a deck from the deck list and go back to the list.
- [ ] The deck page shows the front, back, and box of each card.
- [ ] The deck page shows the number of cards in each of the 5 boxes, including boxes with zero cards.
- [ ] The deck page shows a message when the deck has no cards.
- [ ] A user can add a card. It appears immediately and is in box 1.
- [ ] The form is empty after a card is added, so that the user can add the next card.
- [ ] The server removes outer spaces from the front and back, then rejects empty text or text longer than 200 characters. The user sees a clear error and does not lose the typed text.
- [ ] The number of cards in the deck list is correct after a card is added.
- [ ] A link to a deck that does not exist, or with an incorrect ID format, shows a "not found" page.
- [ ] Tests for card validation were written first, for the front and the back: empty, only spaces, 200 characters, 201 characters, and removal of outer spaces.
- [ ] Tests for the number of cards in each box were written first, including an empty deck.
- [ ] `npm test`, `npm run lint`, and `npm run build` pass.

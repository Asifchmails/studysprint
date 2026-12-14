# 04: Delete decks and cards

**Status:** ready-for-agent

**Spec:** `docs/PRD.md` (user stories 6, 7, 14)

**Blocked by:** 02 (Add cards and see box progress)

**What to build:** A user removes a card that is incorrect or not necessary, or removes a full deck after a confirmation.

## Acceptance criteria

- [ ] A user can delete a card on the deck page. It disappears immediately, and the number of cards in each box is correct.
- [ ] A user can delete a deck from the deck list. The app asks for confirmation first and states that the cards are also deleted.
- [ ] If the user cancels the confirmation, nothing is deleted.
- [ ] When a deck is deleted, its cards are also deleted from the database.
- [ ] The number of cards in the deck list is correct after a card is deleted.
- [ ] If another visitor already deleted the deck or card, the app shows the current data and does not fail.
- [ ] If a delete fails, the user sees an error.
- [ ] `npm test`, `npm run lint`, and `npm run build` pass.

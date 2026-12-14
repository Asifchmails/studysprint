# StudySprint MVP

Status: ready-for-agent

## Problem Statement

A person who learns new material needs to review it many times. If the person reviews all the material equally, they lose time on items that they already know, and they do not spend enough time on difficult items. Paper flashcards in Leitner boxes solve this problem, but it is slow to make, sort, and carry them.

## Solution

StudySprint is a small web app for flashcards. A user creates a deck, adds cards to it, and studies the deck. The app keeps each card in one of 5 Leitner boxes. A correct answer moves the card up one box. A wrong answer moves the card to box 1. Each study session shows the cards in the lower boxes first, so the user sees the difficult cards first.

The app has no login. All visitors share the same decks, cards, and box progress.

## Terms

- **Deck:** a named group of cards.
- **Card:** a front (question), a back (answer), and a box.
- **Box:** a number from 1 to 5 that shows how well the card is known.
- **Session:** one pass through all the cards in a deck.
- **Summary:** the number of correct and wrong answers at the end of a session.

## User Stories

### Decks

1. As a learner, I want to see a list of all decks, so that I can select one to study.
2. As a learner, I want to see the number of cards in each deck, so that I know its size before I open it.
3. As a learner, I want to create a deck with a name, so that I can group cards about one subject.
4. As a learner, I want to see an error if the deck name is empty or too long, so that I can correct it.
5. As a learner, I want to see a message when there are no decks, so that I know what to do first.
6. As a learner, I want to delete a deck and all its cards, so that I can remove material that I do not need.
7. As a learner, I want to confirm before a deck is deleted, so that I do not delete it by mistake.

### Cards

8. As a learner, I want to open a deck and see all its cards, so that I can examine its content.
9. As a learner, I want to add a card with a front and a back, so that I can study it.
10. As a learner, I want to see an error if the front or the back is empty or longer than 200 characters, so that I can correct it.
11. As a learner, I want a new card to start in box 1, so that I study it early.
12. As a learner, I want to see the box of each card, so that I know my progress on it.
13. As a learner, I want to see the number of cards in each box, so that I know my progress on the deck.
14. As a learner, I want to delete a card, so that I can remove an incorrect card and add it again.
15. As a learner, I want to see a message when a deck has no cards, so that I know that I must add one.

### Study

16. As a learner, I want to start a session from the deck page, so that I can study that deck.
17. As a learner, I want the "Study" button to be disabled when a deck has no cards, so that I do not start an empty session.
18. As a learner, I want to study a deck at any time, so that a schedule does not stop me.
19. As a learner, I want to see cards from lower boxes first, so that I study difficult cards first.
20. As a learner, I want a random order in each box, so that I do not memorize the sequence.
21. As a learner, I want to see only the front at first, so that I can try to remember the answer.
22. As a learner, I want to show the answer when I am ready, so that I can compare it with my answer.
23. As a learner, I want to grade my answer as "Correct" or "Wrong", so that the app knows if I knew it.
24. As a learner, I want a correct answer to move the card up one box, so that I see it later in the next session.
25. As a learner, I want a correct answer in box 5 to keep the card in box 5, so that known cards stay there.
26. As a learner, I want a wrong answer to move the card to box 1, so that I see it early in the next session.
27. As a learner, I want to see each card one time in a session, so that the session has a clear end.
28. As a learner, I want to see my position in the session, so that I know how many cards remain.
29. As a learner, I want each answer saved immediately, so that I do not lose progress if I leave the page.
30. As a learner, I want to see an error and try again if an answer is not saved, so that my progress is correct.
31. As a learner, I want to see a summary at the end, so that I know my result.
32. As a learner, I want to select "Study again" after the summary, so that I can start a new session with the new box order.

### General

33. As a visitor, I want to use the app without a login, so that I can start immediately.
34. As a visitor, I want a clear "not found" page for a deck that does not exist, so that I understand a bad link.
35. As a reviewer, I want the README to state that all data is shared, so that I understand this limit.

## Implementation Decisions

### Architecture

- The app uses Next.js (App Router, TypeScript), Tailwind, and Supabase Postgres. It runs on Vercel.
- The app has three screens: deck list, deck page, and study page.
- The browser never connects to Supabase. Only server code reads and writes the database, with `SUPABASE_SECRET_KEY` from the environment.
- The pages show current data. They are not static pages from build time.

### Modules

- **Study logic:** pure functions with no database, network, or React code. It contains the box rule, the session order, the summary count, and the validation rules. The order function receives its source of random numbers as an argument, so that tests are repeatable.
- **Data access:** a small server-only module that reads and writes decks and cards.
- **Server operations:** create deck, delete deck, add card, delete card, and record answer. Each operation validates its input, then uses the data access module.
- **Screens:** they show data and call the server operations. They contain no box or validation rules.

### Schema

- **Deck:** ID, name, and creation time.
- **Card:** ID, deck ID, front, back, box, and creation time.
- The box has a default of 1, and a database constraint limits it to 1 to 5.
- When a deck is deleted, the database also deletes its cards.
- Row Level Security is enabled on both tables, with no policies. Thus, the public Supabase key gives no access.

### Rules

- The server removes spaces at the start and end of text, and then validates the text.
- Card front and back: required, maximum 200 characters.
- Deck name: required, maximum 100 characters. Two decks can have the same name.
- To record an answer, the browser sends the card ID and "correct" or "wrong". It does not send a box number. The server reads the current box and calculates the new box.

### Session behavior

- The app sets the card order one time, at the start of the session.
- The session position is kept only in the browser. A page refresh starts a new session, but saved box changes stay.
- The session continues to the next card only after the answer is saved. The answer buttons are disabled during the save, so that a double click does not move a card two boxes.
- If the save fails, the app shows an error, stays on the same card, and lets the user try again.
- If another visitor deleted the card during the session, the app skips the card and does not count it in the summary.

## Testing Decisions

- A good test checks external behavior: given an input, it checks the result. It does not check internal steps.
- There is one automated test seam: the public functions of the study logic module. Vitest runs the tests. Write each test before its code.
- Box rule tests: correct in boxes 1 to 4, correct in box 5, and wrong in each box.
- Order tests: lower boxes come first, each card appears exactly one time, the order in a box changes with the random source, an empty list is valid, and the input list does not change.
- Summary tests: correct and wrong counts, including zero.
- Validation tests: empty text, text with only spaces, text at the maximum length, text one character too long, and removal of outer spaces.
- The database access, server operations, and screens have no automated tests in the MVP. A manual check on the deployed app covers them: create a deck, add cards, study, refresh, check the boxes, and delete.
- There are no tests in the repo now, so there is no earlier example to follow.

## Out of Scope

- Login, user accounts, and private decks
- AI functions and paid APIs
- Edit functions for decks and cards
- Due dates and time-based review
- Typed answers and automatic grading
- Repeat of wrong cards in the same session
- Saved sessions and review history
- Progress reset
- Charts, search, tags, import, and export

## Further Notes

- The target is a 2-hour assignment. If time is short, keep the study flow and simplify the visual design.
- Any visitor can delete any deck. This is an accepted result of the decision to have no login.
- Deploy to Vercel early to find configuration problems.

A village plans its mela on a board, one column a day. **Write `script.js`.** `work.js` gives the `days` with their `cards`. Draw each card from the template `#card`; its four buttons get names like `Up: Paint the gate`. The select `#who` shows only the cards `by` one person.

**Moves**

- `Up` puts the card **directly before the nearest seen card above it**, `Down` directly after the nearest one below it. The others keep their order.
- `Earlier` and `Later` put it at the very end of the day before or after.
- A day never holds more cards than its `room`; unseen ones count too.
- A move that cannot be done changes nothing. `#note` says `Thursday is full`, or `Cannot go further` if there is no such day or seen card.

**`.count`** of each day says seen and all: `2 of 5`.

**`#undo`** takes back one move per press, from the latest to the very first. Every card stands exactly where it stood, whatever `#who` says now. Refused moves do not count. With none left, `#note` says `Nothing to undo`.

**Focus**

- After a move, done or refused: the same button of that card.
- After an undo: the button that made that move, or `#undo` if it is not seen now.

After a move or undo that worked, `#note` is empty. No button is disabled.

**Example.** Friday holds tents (Raju), lights, wheel, plots (Raju), tanks. With only Raju's cards seen, `Up` on plots gives plots, tents, lights, wheel, tanks.

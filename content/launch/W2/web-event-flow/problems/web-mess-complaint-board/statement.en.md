New complaints go up on the hostel mess board all day. **Write `script.js`** so that the buttons work in every complaint, also in later ones.

The locked `board.js` draws the rows in `#board`, and its form puts each new complaint on top. A row is an `<li>` with the text, a button `.me-too` with a number in `.count`, and a button `.solved`.

**`Me too`**

- A click adds 1 to the number and sets `aria-pressed="true"` on the button.
- A second click takes the 1 back and sets `aria-pressed="false"`. Each row counts for itself.

**`Solved`**

- The row stays in its place and gets the class `done`. Both its buttons become `disabled`. Its number stays.

A click on the icon, the word or the number in a button counts. A click on the text or beside the buttons changes nothing and gives no error.

**The line `#open`** counts the rows without `done`: `3 complaints open`, `1 complaint open`, or `No open complaints`. It is right when the page opens and after each change. `board.js` calls your `showOpen` after each new complaint, so keep that name.

**Example.** `Monday dal is mostly water` has 12. Click `Me too`: 13. Pin up `Tea has no ginger`: it stands on top with 0, and the line says `4 complaints open`.

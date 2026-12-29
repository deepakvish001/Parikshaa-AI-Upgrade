**Write `script.js`** so that each name chosen in the field `#helper` becomes a removable chip. All other files are fixed.

`suggest.js` does suggestions: call `suggest(field, list, names, choose)` once. `names` is your function returning the names that may be suggested now. `choose` is yours too: it gets the chosen name, when the field is already empty.

**Chips**, in `#chips`, in choosing order: `<li class="chip">` with the name and a `<button class="remove">` with `aria-label` `Remove Dev`. CSS draws the cross.

- A chosen name is not suggested. Once removed it is suggested again, in its place in `people`.
- After removal by button, focus goes to the next chip's button; if none, the chip before; if no chip is left, the field.

**At most 4.** With 4 chips the field is `readonly`; with fewer it is not.

**`Backspace` in the empty field.** The first press only marks the last chip with class `is-marked`. The second removes it, and focus stays in the field. Typing or leaving the field removes the mark. This also works with 4 chips.

| When | `#note` says |
|---|---|
| a chip is marked | `Press Backspace again to remove Dev` |
| no chip | `Choose up to 4 helpers` |
| 1 to 3 chips | `2 of 4 chosen` |
| 4 chips | `The team is full: 4 of 4` |

The first-aid tent of a mela needs helpers. Each name chosen in the field `#helper` becomes a chip that can be removed. **Write `script.js`.** All other files are fixed.

`suggest.js` does the suggestions: call `suggest(field, list, names, choose)` once. `names` is your function: it returns the names that may be suggested just now. `choose` is yours too: it gets the chosen name, when the field is already empty.

**Chips**, in `#chips`, in the order of choosing: `<li class="chip">` with the name and a `<button class="remove">` with the `aria-label` `Remove Dev`. The CSS draws the cross.

- A chosen name is not suggested. Once removed it is suggested again, in its place in `people`.
- After a removal by the button, the focus goes to the button of the next chip; if there is none, of the chip before; if no chip is left, to the field.

**At most 4.** With 4 chips the field is `readonly`; with fewer it is not.

**`Backspace` in the empty field.** The first press only marks the last chip with the class `is-marked`. The second removes it, and the focus stays in the field. Typing something or leaving the field takes the mark away. This also works with 4 chips.

| When | `#note` says |
|---|---|
| a chip is marked | `Press Backspace again to remove Dev` |
| no chip | `Choose up to 4 helpers` |
| 1 to 3 chips | `2 of 4 chosen` |
| 4 chips | `The team is full: 4 of 4` |

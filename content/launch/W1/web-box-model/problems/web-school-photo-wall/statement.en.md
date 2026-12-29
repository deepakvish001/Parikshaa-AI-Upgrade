**In `style.css`, give every `.photo` its shape with `aspect-ratio: 4 / 3`, and draw two rings with `outline`.** A press on a `.tile` chooses it: `page.js` sets its `aria-pressed` to `"true"`, and to `"false"` on the next press.

- `aspect-ratio: 16 / 9` gives a box its shape, 16 wide and 9 high, while it has a width but no `height` of its own.
- `outline` is written like `border` but takes no room. `outline-offset` is its distance from the box.
- `:focus-visible` is the element the keyboard has reached.

1. **Shape.** Every `.photo` is 4 wide and 3 high, on every screen.
2. **Chosen.** While a tile is chosen, its `.photo` has a solid outline, `4px` wide, in `rgb(200, 30, 90)`, touching the photo.
3. **Keyboard.** The `.tile` reached by keyboard has a solid outline, `4px` wide, in `rgb(20, 48, 130)`, `4px` away. A mouse click does not draw it.

Both rings can show at once. No photo or tile moves or shrinks, not even by 1 pixel. "Hang two more" adds tiles; the rules hold there.

Example: at first only "The 100 m race" is chosen.

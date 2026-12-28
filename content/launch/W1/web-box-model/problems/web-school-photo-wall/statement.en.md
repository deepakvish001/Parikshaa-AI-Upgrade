Class 9 picks photos for the year book. A press on a `.tile` chooses it: `page.js` sets its `aria-pressed` to `"true"`, and to `"false"` on the next press. But nothing shows it yet, and on a phone the photos are tall strips. **Repair `style.css`.** The other files are locked.

What you need:

- `aspect-ratio: 16 / 9` gives a box its shape: 16 wide, 9 high. It works while the box has a width but no `height` of its own.
- `outline` is written like `border`, but it is painted over the page and takes no room. `outline-offset` is its distance from the box.
- `:focus-visible` is the element that the keyboard has reached.

1. **Shape.** Every `.photo` is 4 wide and 3 high, at every screen width.
2. **Chosen.** While a tile is chosen, its `.photo` has a solid outline, `4px` wide, in `rgb(200, 30, 90)`, touching the photo.
3. **Keyboard.** The `.tile` reached by keyboard has a solid outline, `4px` wide, in `rgb(20, 48, 130)`, `4px` away. A mouse click does not draw it.

A tile can be both; then both rings show. No photo or tile moves or shrinks, not even by 1 pixel. "Hang two more" adds tiles, and the rules hold there too.

Example: at first only "The 100 m race" is chosen.

Mahalaxmi Kirana shows its bills on a tablet at the counter. But the prices stick to the names and the stamp sits in a corner. **Write the CSS in `style.css`.** The HTML is fixed.

**The lines.** Each `.line` holds a `.name` and a `.price`.

- The name begins at the left edge of the line. The price ends at the right edge.
- The two are centred to each other, top to bottom. A long name takes two lines or more, and the price is then level with the middle of it.
- There is always at least `16px` between the name and the price, also when the name is long.

**The stamp.** Beside the lines (below them on a phone) is a `.stamp-panel` with one `.stamp` in it.

- The stamp is exactly in the middle of its panel, left to right and top to bottom.
- It keeps its own size. Its tilt is given.

Both must hold for the two bills on the page, though their panels are not equally high and one stamp is longer, and at every width from 320 px up. The page never scrolls sideways.

For example: in bill 214 the first name is long, and `₹845` stands at the right edge, level with the middle of that name.

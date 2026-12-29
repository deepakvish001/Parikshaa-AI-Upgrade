**In `style.css`, lay out the bill's lines and its stamp.** The HTML is fixed.

**Lines.** Each `.line` holds a `.name` and a `.price`.

- The name begins at the left edge of the line. The price ends at the right edge.
- The two are centred to each other, top to bottom. A long name takes two or more lines, and the price is level with its middle.
- There is always at least `16px` between name and price.

**Stamp.** Beside the lines (below them on a phone) is a `.stamp-panel` with one `.stamp`.

- The stamp is exactly in the middle of its panel, both ways.
- It keeps its own size. Its tilt is given.

Both must hold for the two bills on the page, though their panels are not equally high and one stamp is longer, and at every width from 320 px up. The page never scrolls sideways.

For example: in bill 214 the first name is long, and `₹845` stands at the right edge, level with the middle of that name.

**In `style.css`, lay out the rows of the bus board.** The HTML is fixed: each `.route` holds a `.number`, a `.place` and a `.time`, in this order.

- The three stand side by side, `12px` apart.
- `.number` is `56px` wide in every row, for bus "7" as well as "112".
- `.time` is `72px` wide in every row and ends at the right side of the row, inside its padding.
- `.place` takes all the width left.
- A long destination wraps inside `.place`. It never makes the sides narrower and never pushes the time out.
- This is true on both lists, from 320 px up. The page never scrolls sideways.

The row padding, colours and text sizes are ready.

**Example.** On a 375 px phone a row has 319 px inside its padding. The sides take 56 and 72 px and the gaps 24 px, so the middle is 167 px wide.

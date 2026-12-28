People at Rani Chowk read the bus board in one quick look: number at the left, place in the middle, time at the right. On the new page the three parts still lie one below the other. **Lay out the rows in `style.css`.** The HTML is fixed: each `.route` holds a `.number`, a `.place` and a `.time`, in this order.

- The three parts stand side by side, with `12px` between them.
- `.number` is `56px` wide in every row, for bus "7" as well as for "112".
- `.time` is `72px` wide in every row and ends at the right side of the row, inside its padding.
- `.place` takes all the width that is left.
- A long destination wraps onto more lines inside `.place`. It never makes the two sides narrower and never pushes the time out.
- This is true on both lists, at every width from 320 px up. The page never scrolls sideways.

The padding of a row, the colours and the text sizes are ready.

**Example.** On a 375 px phone a row has 319 px inside its padding. The sides take 56 and 72 px and the gaps take 24 px, so the middle is 167 px wide.

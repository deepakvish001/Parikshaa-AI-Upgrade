**In `style.css`, lay out the tags of each stall.** The HTML is fixed. Every stall has a list `.tags`, and each item is a `.tag`.

- Tags stand side by side from the left, as many as fit. A tag with no room goes to a new row by itself.
- Between two tags in a row there is `12px`; between two rows `8px`.
- Each tag keeps its words on one line.
- A tag is only as wide as its words need; it is never stretched to fill a row.
- There is no extra space around the tags: not above the first row, not below the last, not at the left.
- All this holds for stalls with two, three or seven tags, from 320 px up. The page never scrolls sideways.

For example: on a laptop the three long tags of the clay stall stand in one row. At 320 px each has a row of its own, with `8px` between rows, while `Veg` and `Spicy` of the chaat stall still share a row. Other tags read like `UPI` or `Under ₹50`.

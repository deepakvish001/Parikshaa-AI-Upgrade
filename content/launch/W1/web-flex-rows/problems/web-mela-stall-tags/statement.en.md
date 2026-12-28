The evening mela has a page for its stalls. Small tags tell what you get: `Veg`, `UPI`, `Under ₹50`. Now each tag stands in a line of its own. **Write the CSS in `style.css`.** The HTML is fixed.

Every stall has a list `.tags`, and each item in it is a `.tag`.

- The tags stand side by side from the left, as many as there is room for. A tag that finds no room goes to a new row by itself.
- Between two tags in a row there is `12px`. Between two rows there is `8px`.
- Each tag keeps its words on one line.
- A tag is only as wide as its words need. It is never stretched to fill a row.
- There is no extra space around the tags: not above the first row, not below the last one, not at the left.
- All this holds for stalls with two, three or seven tags, at every width from 320 px up. The page never scrolls sideways.

For example: on a laptop the three long tags of the clay stall stand in one row. At 320 px each of them has a row of its own, with `8px` between the rows, while `Veg` and `Spicy` of the chaat stall still share a row.

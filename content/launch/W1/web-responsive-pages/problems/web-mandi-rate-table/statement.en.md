Farmers look up Harda mandi rates on their phones, but the usual price is off the screen. **In `style.css`, turn each row into a small card on phones.** The HTML is fixed. It holds two tables `.rates` with different columns, and both must work.

**Below `640px`:**

- Each body row is a card as wide as the table, one below the other, `12px` apart.
- In a card, the crop name (the `th` of the row) comes first, on its own line.
- Every `td` then has a line of its own: the name of its column on the left, its value `.value` on the right. Each `td` has that name in its `data-label`: show it exactly as written.
- The header row `thead` is not seen, but it stays in the page for screen readers. So it is not `display: none` and not `visibility: hidden`. It takes only `1px` by `1px`, and what does not fit is cut off with `overflow: hidden`.
- The page does not scroll sideways, down to `320px`.

**From `640px` on**, it is the normal table: header row on top, cells side by side, no column name before a value. This table is given.

Example: at `375px` the first card says "Wheat", then "Variety" with "Sharbati" on the right, then "Came in" with "1,240 q".

**Finish both tables in `style.css`.** The HTML is fixed, and the same rules must suit both.

**Rows** (inside `tbody`)

- The first, third, fifth row and so on get background `#e5ebfb`, on the row itself, the `tr`. Counting starts again in each table.
- The rows between get no colour.
- The heading row stays `#24345f` and the total row `#cdd7ef`. Both are given.

**Number columns**

- Every number cell has class `num`, and so do the heading above and the total below it. All stand at the right side of their column.
- Ask the font for figures of equal width: `font-variant-numeric` must be `tabular-nums` on every `.num` cell.
- All other cells stay on the left.

**Example.** In the stock table, Rice, Sugar and Salt are coloured, Wheat and Toor dal are not. Under "Left", the last figures of `853.5`, `94.0` and `1,775.5` stand below each other.

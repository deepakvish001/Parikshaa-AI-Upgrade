Meena runs the ration shop. Every evening she reads two tables from her phone to the officer: the stock, and the cards served. Today her eye slips from one row to the next, and the numbers do not stand below each other. **Finish both tables in `style.css`.** The HTML is fixed, and the same rules must suit both tables.

**The rows of goods and days** (the rows inside `tbody`)

- The first, third, fifth row and so on get the background `#e5ebfb`. Give it to the row itself, the `tr`. Counting starts again in each table.
- The rows between them get no colour.
- The heading row stays dark blue (`#24345f`) and the total row stays `#cdd7ef`. Both colours are given.

**The number columns**

- Every number cell has the class `num`, and so has the heading above it and the total below it. All of them stand at the right side of their column.
- Ask the font for figures that are all equally wide: `font-variant-numeric` must be `tabular-nums` on every `.num` cell.
- All other cells stay on the left.

**Example.** In the stock table, Rice, Sugar and Salt are coloured, Wheat and Toor dal are not. Under "Left", the last figures of `853.5`, `94.0` and `1,775.5` stand below each other.

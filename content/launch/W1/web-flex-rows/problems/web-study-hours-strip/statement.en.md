Meera wants to see where her week goes: a block of 3 hours must be three times as wide as one of 1 hour. **Write the CSS in `style.css`.** The HTML is fixed.

Each `.day` holds a `.day-name` and then its `.block` items. Every block carries its hours in the HTML as `--hours`, a number that your CSS can read with `var(--hours)`.

- The name and the blocks of a day stand in one row, with `8px` between neighbours.
- `.day-name` is always exactly `88px` wide, on every screen.
- The blocks share all the width that is left, so the last one ends at the right edge of the row. A day with one block gives it everything.
- Within a day, widths follow the hours only. Two blocks of 2 hours are equally wide, however long their texts are.
- Days have different totals: Monday has 6 hours, Wednesday 5.
- All this holds from 320 px up, and the page never scrolls sideways.

The text direction on narrow screens is given; keep it.

For example, on a 320 px screen Monday has 176 px left for its blocks. Shared 1 : 2 : 3, they are about 29, 59 and 88 px wide.

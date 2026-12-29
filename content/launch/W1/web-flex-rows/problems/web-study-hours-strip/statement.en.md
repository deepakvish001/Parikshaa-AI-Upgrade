**In `style.css`, make each block's width follow its hours**: a 3-hour block is three times as wide as a 1-hour one. The HTML is fixed. Each `.day` holds a `.day-name` and then `.block` items. Every block carries its hours as `--hours`, which CSS can read with `var(--hours)`.

- The name and blocks of a day stand in one row, `8px` between neighbours.
- `.day-name` is always exactly `88px` wide.
- The blocks share all the width left, so the last one ends at the row's right edge. A day with one block gives it everything.
- Within a day, widths follow the hours only. Two blocks of 2 hours are equally wide, however long their texts.
- Days have different totals: Monday has 6 hours, Wednesday 5.
- All this holds from 320 px up, without sideways scroll.

The text direction on narrow screens is given; keep it.

For example, on a 320 px screen Monday has 176 px left for its blocks. Shared 1 : 2 : 3, they are about 29, 59 and 88 px wide.

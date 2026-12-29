**In `style.css`, lay out both walls (`.wall`).** The HTML is fixed. A photo is an `li.photo`; some also have the class `wide`, `tall` or `big`.

- Below `640px` a wall has 2 columns, from `640px` up 4. The columns are equally wide and fill the wall.
- Each row is `180px` high, however many rows are needed. The space between photos is `16px`, across and down.

| Class | Columns | Rows |
|---|---|---|
| none | 1 | 1 |
| `wide` | 2 | 1 |
| `tall` | 1 | 2 |
| `big` | 2 | 2 |

**No hole may stay in a wall.** Take the photos in HTML order. Each goes to the first free place where it fits, looking from the top left, row by row. So a later photo may stand above an earlier one and fill a hole left there.

Example: on a laptop, Saturday's fourth photo, the bangle stall, stands in the top right corner. That wall has exactly 4 full rows, so it is `768px` high. On a phone it has 8 full rows.

The page never scrolls sideways, from 320 px up.

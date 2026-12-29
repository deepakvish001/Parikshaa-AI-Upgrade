**In `style.css`, lay out the board.** The HTML is fixed: a list `.board` with eight `.item` cards.

| Screen width | Columns |
|---|---|
| less than 600 px | 1 |
| 600 px to 959 px | 2 |
| 960 px or more | 4 |

- At exactly `600px` there are already 2 columns, and at exactly `960px` already 4.
- The space between two cards is `16px`, across and down. No extra space at the board's outer edges.
- All columns are equally wide and together fill the board.
- Cards in one row are equally high, also when one note is longer.
- The board is never wider than `1120px`. On a wider screen it stands in the middle.
- The page never scrolls sideways, from 320 px up.

The page's side padding (`16px`) is given; keep it.

Raju's canteen shows its prices on a phone at the counter, on a tablet at the gate and on a big screen in the hall. The same page must suit all three. **Lay out the board in `style.css`.** The HTML is fixed: a list `.board` with eight `.item` cards.

| Screen width | Columns |
|---|---|
| less than 600 px | 1 |
| 600 px to 959 px | 2 |
| 960 px or more | 4 |

- At exactly `600px` there are already 2 columns, and at exactly `960px` already 4.
- The space between two cards is `16px`, both across and down. There is no extra space at the outer edges of the board.
- All columns are equally wide, and together they fill the board.
- Cards in the same row are equally high, also when one note is longer.
- The board is never wider than `1120px`. On a wider screen it stands in the middle.
- The page never scrolls sideways, at any width from 320 px up.

The page's own side padding (`16px`) is given; keep it.

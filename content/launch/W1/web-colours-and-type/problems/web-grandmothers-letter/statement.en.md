**Lay out the letter in `style.css`** so that lines are easy to read. The HTML and `base.css` are fixed; the whole letter is one `.letter`.

- The column `.letter` is as wide as 60 characters of its own text (`60ch`), never wider.
- It stands in the middle of the page, with equal space on both sides.
- On a smaller screen it fills the width that is there. Nothing scrolls sideways, from 320 px up.
- The `.date` stands at the right edge of the column.
- The `h1` title stands in the middle of the column.
- All other text starts at the left edge.

The button **Bigger text** changes the letter from `18px` to `26px`, and back on a second press. It works already. The column must follow both times and still be 60 characters wide.

Example: on a laptop 1280 px wide the column takes about half the screen. After **Bigger text** it is clearly wider. On a phone 375 px wide it is 327 px wide, because the page keeps `24px` free on each side.

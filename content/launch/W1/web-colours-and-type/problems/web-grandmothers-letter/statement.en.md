Aaji's letters are being kept on a web page for the family. On a laptop each line now runs across the whole screen and is hard to follow. **Lay out the letter in `style.css`.** The HTML and `base.css` are fixed; the whole letter is one `.letter`.

- The column `.letter` is as wide as 60 characters of its own text (`60ch`), and never wider.
- It stands in the middle of the page, with equal space on both sides.
- On a smaller screen the column fills the width that is there. Nothing scrolls sideways, from 320 px up.
- The `.date` stands at the right edge of the column.
- The title, the `h1`, stands in the middle of the column.
- All other text starts at the left edge: the greeting, the paragraphs and the name at the end.

The button **Bigger text** changes the letter from `18px` to `26px`, and a second press changes it back. It works already. The column must follow both times and still be 60 characters wide.

Example: on a laptop 1280 px wide the column takes about half of the screen. After a press on **Bigger text** it is clearly wider. On a phone 375 px wide it is 327 px wide, because the page keeps `24px` free on each side.

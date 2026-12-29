**In `style.css`, make the small buttons easy to hit with a thumb.** The HTML is fixed. Now plus, minus and remove are only 24 px.

The buttons `.icon-btn` stand in `.controls`, one row per food. The page links `.pages a` stand in one row in `.pages ul`. For all of them, at every screen width:

- Each button and link is at least `44px` wide and `44px` high.
- Between two neighbours in a row there is at least `8px`, also beside the number `.qty`.
- The icon does not grow: every `svg` stays `16px` by `16px`.
- The icon, or the number of a page link, stands in the middle of its button.
- No row breaks and the page never scrolls sideways, from 320 px up. At 320 px the five page links share 288 px.

The checks measure these sizes at 320, 375 and 1024 px, with a mouse pointer, not touch.

Example: the minus button of Veg thali grows from 24 × 24 to 44 × 44, and its line is still 16 px wide, in the middle.

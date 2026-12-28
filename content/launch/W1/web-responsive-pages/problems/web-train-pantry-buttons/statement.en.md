On a moving train nobody has a steady hand. In the pantry order page the plus, minus and remove buttons are only 24 px, and passengers remove a tea when they want one more. **Make them easy to hit with a thumb, in `style.css`.** The HTML is fixed.

The buttons `.icon-btn` stand in `.controls`, one row for each food. The menu page links `.pages a` stand in one row in `.pages ul`. For all of them, at every screen width:

- Each button and each link is at least `44px` wide and at least `44px` high.
- Between two neighbours in a row there is at least `8px` of space, also beside the number `.qty`.
- The icon inside does not grow: every `svg` stays `16px` by `16px`.
- The icon, or the number of a page link, stands in the middle of its button.
- No row breaks and the page never scrolls sideways, from 320 px up. At 320 px the five page links share 288 px.

The checks measure these sizes at 320, 375 and 1024 px. They use a mouse pointer, not touch.

Example: the minus button of Veg thali grows from 24 × 24 to 44 × 44, and its small line is still 16 px wide, in the middle.

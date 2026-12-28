On Meena Ma'am's tall office screen her tuition page looks unfinished: the footer hangs in the middle, and the `Join batch` buttons stand at three different heights. **Finish the layout in `style.css`.** The HTML is fixed.

**The footer**

`.page` holds everything: `.top`, `.content` and `.foot`.

- When the content is shorter than the screen, the page is exactly as tall as the screen, and `.foot` ends at its bottom edge.
- When the content is longer than the screen, `.foot` comes after the last card. It never covers a card.
- This holds on every screen, also when texts wrap.

**The buttons**

- In every `.batch` the `.join` button is at the bottom, `20px` above the card's lower edge (the card's own padding). Cards side by side are already equally tall.
- The heading, the time and the note stay together at the top.
- There is at least `16px` between the button and the text over it, also under the longest note and under a `.batch-seats` line.
- The button stays as wide as its words need, at the left.

For example: on a screen `1024px` wide and `900px` high, the three buttons stand on one line and the footer ends at `900px`. On a phone `375px` wide and `640px` high, the footer comes after the third card.

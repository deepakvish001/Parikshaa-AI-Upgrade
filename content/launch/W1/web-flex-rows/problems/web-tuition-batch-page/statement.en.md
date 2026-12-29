**In `style.css`, finish the layout: the footer goes to the bottom, and so do the `Join batch` buttons in the cards.** The HTML is fixed.

**Footer.** `.page` holds `.top`, `.content` and `.foot`.

- When the content is shorter than the screen, the page is exactly as tall as the screen, and `.foot` ends at its bottom edge.
- When the content is longer, `.foot` comes after the last card. It never covers a card.
- This holds on every screen, also when texts wrap.

**Buttons**

- In every `.batch` the `.join` button is at the bottom, `20px` above the card's lower edge (the card's padding). Cards side by side are already equally tall.
- Heading, time and note stay together at the top.
- At least `16px` lies between the button and the text over it, also under the longest note and under a `.batch-seats` line.
- The button stays as wide as its words need, at the left.

For example: on a screen `1024px` wide and `900px` high, the three buttons stand on one line and the footer ends at `900px`. On a phone `375px` wide and `640px` high, the footer comes after the third card.

Shanti Nagar prints its own small newspaper, and Meena puts it on the web too. Some people write a lot, some four words, and no two cards match. **Cut the long texts in `style.css`.** The HTML is fixed, and the full text stays in it.

**The headline, `.headline`**

- It always takes one line, `28px` high.
- When it is too long, it runs to the right edge of the card, even mid-word, and ends there in three dots.

**The summary, `.summary`**

- It shows at most three lines of `24px`, so `72px`. If there is more, the third line ends in three dots and nothing shows below it.
- A shorter one takes only the lines it needs: one line is `24px` high.
- A very long word, like the hashtag in the last card, goes on in the next line and is not cut off at the edge.

All this holds at every width from 320 px up, and the page never scrolls sideways. The line heights and the layout of the cards are given; keep them.

**Example:** on a phone, the news about the water tanker shows one line of headline and three lines of summary, both ending in dots. "Nine runs in the last over." stays one line, without dots.

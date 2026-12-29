**Cut the long texts in `style.css`.** The HTML is fixed, and the full text stays in it.

**Headline, `.headline`**

- It always takes one line, `28px` high.
- When too long, it runs to the right edge of the card, even mid-word, and ends there in three dots.

**Summary, `.summary`**

- It shows at most three lines of `24px`, so `72px`. If there is more, the third line ends in three dots and nothing shows below.
- A shorter one takes only the lines it needs: one line is `24px` high.
- A very long word, like the hashtag in the last card, goes on in the next line and is not cut off at the edge.

All this holds from 320 px up, and the page never scrolls sideways. The line heights and the card layout are given; keep them.

**Example:** on a phone, the water tanker news shows one headline line and three summary lines, both ending in dots. "Nine runs in the last over." stays one line, without dots.

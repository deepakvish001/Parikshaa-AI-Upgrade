The Jagruti self-help group sells its pickles from one page. People open it on every kind of screen. **Lay out both lists `.jars` in `style.css`, without any `@media`.** The HTML is fixed: `#new` holds two `.jar` cards, `#all` holds seven.

- As many cards stand in a row as fit, each at least `200px` wide. The space between cards is `16px`, across and down.
- The cards of a full row fill the list from edge to edge and are equally wide.
- If the last row of `#all` is not full, its cards keep the width of the others.
- If all cards of a list fit in one row, they share the whole row. So `#new` never has a hole on the right.
- If the list itself is narrower than `200px`, the card is as narrow as the list. The page never scrolls sideways from 240 px up.

The list is 48 px narrower than the screen, and at most `1080px` wide. This is given.

**Example**

| List width | In a row, `#all` | In a row, `#new` |
|---|---|---|
| 415 px | 1 | 1 |
| 416 px | 2 | 2 |
| 632 px | 3 | 2 |
| 1080 px | 5 | 2 |

At 632 px three cards of 200 px and two spaces of 16 px just fit.

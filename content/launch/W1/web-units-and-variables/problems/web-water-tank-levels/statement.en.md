Tilak Lane looks at one page each evening to see how much water is left on every roof. The tanks and houses are drawn, but the water and the pipes are missing. **Write their sizes, and the space round the house names, in `style.css`.** The HTML and `page.css` are fixed.

| Class | What it needs |
|---|---|
| `.level-75` | height: 75% of the height of its tank |
| `.level-40` | height: 40% of the height of its tank |
| `.level-10` | height: 10% of the height of its tank |
| `.pipe` | width: 80% of the width of its roof, `.roof` |
| `.plate` | padding above and below: 5% of the **width** of the house, `.house` |
| `.plate` | padding left and right: 10% of the width of the house |

- The tanks are not equally high, and two of them carry the same class `.level-75`. On a phone some tanks are drawn lower.
- The houses and roofs change their width with the screen. Everything in the table must still be true at every width.
- The page never scrolls sideways.

Example: on a laptop 1280px wide, the first tank is 240px high, so its water is 180px high. A roof is 240px wide, so its pipe is 192px. A house is 280px wide, so its name has 14px above and below and 28px at each side.

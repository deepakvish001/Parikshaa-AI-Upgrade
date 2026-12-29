**Write the sizes of the water, the pipes and the house names' space in `style.css`.** The HTML and `page.css` are fixed.

| Class | What it needs |
|---|---|
| `.level-75` | height: 75% of the height of its tank |
| `.level-40` | height: 40% of the height of its tank |
| `.level-10` | height: 10% of the height of its tank |
| `.pipe` | width: 80% of the width of its roof, `.roof` |
| `.plate` | padding above and below: 5% of the **width** of the house, `.house` |
| `.plate` | padding left and right: 10% of the width of the house |

- The tanks are not equally high, and two share the class `.level-75`. On a phone some tanks are drawn lower.
- Houses and roofs change width with the screen. The table must be true at every width.
- The page never scrolls sideways.

Example: on a 1280px laptop the first tank is 240px high, so its water is 180px. A roof is 240px wide, so its pipe is 192px. A house is 280px wide, so its name has 14px above and below and 28px at each side.

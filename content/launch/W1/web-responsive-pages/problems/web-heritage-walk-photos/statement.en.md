Chandpura town has a heritage walk with four stops, each with a picture. But the pictures are drawn at full size: on a phone they run out of the page, on a laptop they run into the text. **Make the pictures behave, in `style.css`.** The HTML and the four pictures are fixed. Each `img` stands in a `.photo` with its caption under it, and `.photo` is as wide as its column.

- A picture wider than its column shrinks until it is exactly as wide as `.photo`.
- A picture keeps its shape at every size. It is never squashed, stretched or cut.
- A picture is never drawn larger than its own size. If there is more room, the rest stays empty.
- The caption stays below its picture. The page never scrolls sideways, from 320 px up.

| Picture | Own size |
|---|---|
| stepwell | 960 × 640 |
| fort gate | 800 × 1000 |
| banyan | 520 × 390 |
| old coin | 180 × 180 |

Example: on a phone 375 px wide the column is 343 px. The fort gate is then 343 px wide and about 429 px high. The coin is still 180 × 180, there and on every other screen.

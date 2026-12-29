**In `style.css`, set three sizes that follow the screen, each inside its limits.** The HTML and `page.css` are fixed.

| Part | What | Size |
|---|---|---|
| `.title` | letters | 8% of the screen's width, never under `36px`, never over `96px` |
| `.poster` | padding left and right | 5% of the screen's width, at least `20px` |
| `.facts` | width of the box | `640px`, never more than the space inside the poster |

- Between the limits the sizes grow smoothly, not in steps.
- The width of `.facts` counts its border and padding.
- The space above and below in `.poster` is given; keep it.
- The page never scrolls sideways, from 320 px up.

Example: on an 800 px screen the title is 64px, the space at each side 40px and the box 640 px wide. On a 320 px phone they are 36px, 20px and 280 px. On a 1400 px screen they are 96px, 70px and 640 px.

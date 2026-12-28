Ishita, Manav and Tenzin show their water filter at the district science fair. Their poster opens on a small phone, on the school's laptop and on the wide screen in the hall. **In `style.css`, set three sizes that follow the screen, each inside its limits.** The HTML and `page.css` are fixed.

| Part | What | Size |
|---|---|---|
| `.title` | letters | 8% of the screen's width, but never under `36px` and never over `96px` |
| `.poster` | padding at the left and at the right | 5% of the screen's width, but at least `20px` |
| `.facts` | width of the box | `640px`, but never more than the space inside the poster |

- Between the limits the sizes grow smoothly, not in steps.
- The width of `.facts` counts its border and padding.
- The space above and below in `.poster` is given; keep it.
- The page never scrolls sideways, from 320 px up.

Example: on a screen 800 px wide the title is 64px, the space at each side 40px and the box 640 px wide. On a phone of 320 px they are 36px, 20px and 280 px. On a screen of 1400 px they are 96px, 70px and 640 px.

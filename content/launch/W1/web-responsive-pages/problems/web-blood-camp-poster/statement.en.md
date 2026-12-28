Sister Meera runs a blood donation camp in Satara. Her page was made on a laptop. On a phone two columns are squeezed side by side, and on a laptop the call line repeats the number beside the map. **In `style.css`, make the page right on both sides of `720px`.** The HTML is fixed.

| | Less than 720 px | 720 px or more |
|---|---|---|
| `.call-strip`, the yellow call line | seen | not seen |
| `.map-panel`, map and directions | not seen | seen |
| `.details` and `.bring`, the two parts of `.camp` | one below the other, `.details` first, each as wide as `.camp` | side by side, `.bring` on the right |

- Side by side, `.bring` is `260px` wide and `.details` takes the rest.
- The space between `.details` and `.bring` is `20px` at every width.
- What is not seen leaves no empty space. The other parts of the page stay `20px` apart, as they are now.
- The page never scrolls sideways, from 320 px up.

Example: at 719 px a visitor sees the call line and no map. At exactly 720 px she sees the map and no call line. There is no width with both, and none without either.

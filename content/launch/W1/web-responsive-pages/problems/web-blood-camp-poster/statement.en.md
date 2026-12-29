**In `style.css`, make the blood camp page right on both sides of `720px`.** The HTML is fixed.

| | Less than 720 px | 720 px or more |
|---|---|---|
| `.call-strip`, the yellow call line | seen | not seen |
| `.map-panel`, map and directions | not seen | seen |
| `.details` and `.bring`, the two parts of `.camp` | one below the other, `.details` first, each as wide as `.camp` | side by side, `.bring` on the right |

- Side by side, `.bring` is `260px` wide and `.details` takes the rest.
- The space between `.details` and `.bring` is `20px` at every width.
- What is not seen leaves no empty space. The other parts of the page stay `20px` apart.
- The page never scrolls sideways, from 320 px up.

Example: at 719 px the call line is seen and no map. At exactly 720 px the map is seen and no call line. No width has both, and none has neither.

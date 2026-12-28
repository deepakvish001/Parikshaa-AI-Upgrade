Shubh Aangan shows wedding halls in a main part and a side part, with the same card in both. On a laptop the side part is only `300px` wide. On a tablet it stands below the main part, as wide as the page. **In `style.css`, make each card fit the place it stands in.** The HTML and `page.css` are fixed.

Each card `.hall` stands in a box `.place`. The width of its `.place` decides, not the width of the screen:

| Width of `.place` | The card |
|---|---|
| less than 420 px | stands: picture on top, text below (this is given) |
| 420 px or more | lies: picture on the left, text on the right |

In a lying card:

- The picture `.hall-photo` is `180px` wide and as high as the whole card.
- The text `.hall-text` starts at the top of the card and fills the rest of its width.
- The name `.hall-name` is `24px` instead of `20px`.

The cards in one part always stay one below the other, `16px` apart.

On a laptop the tick box "Equal parts" makes both parts equally wide. Only the places change, not the screen, and the cards must follow.

Example: on a `1280px` screen the two main cards lie and the two side cards stand. Tick "Equal parts", and all four lie.

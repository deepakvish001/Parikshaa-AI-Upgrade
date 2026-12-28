Model High School puts its Diwali mela on the web. Two pictures are ready in the project: `mela.svg`, the ground at dusk with a row of lamps at its bottom, and `toran.svg`, one small piece of a door garland. **Write the backgrounds of three classes in `style.css`.** The HTML is fixed.

**`.banner`** (used twice, once high and once low)

- `mela.svg` fills the whole box at every screen size and keeps its own shape. It is there only once.
- What does not fit is cut off. Its bottom, with the lamps, is always in view, and its middle stays in the middle.

**`.shade`** (lies over the picture, under the words)

- An even change from `rgb(24 10 48 / 90%)` at the top edge to `rgb(24 10 48 / 0%)` at the bottom edge.

**`.programme`**

- `toran.svg`, `48px` wide and `48px` high, starts in the top left corner and repeats across the box in one row, never down.

The colours already given, `#180a30` for `.banner` and `#fffaf0` for `.programme`, stay under the pictures. They show until a picture loads.

**Example:** on a laptop the banner is wide, so some sky is cut off at the top. On a phone it is narrow, so the sides are cut off. The lamps are on both.

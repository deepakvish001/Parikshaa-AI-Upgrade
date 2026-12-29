**Write the backgrounds of three classes in `style.css`.** The HTML is fixed. `mela.svg` (a ground at dusk with lamps at the bottom) and `toran.svg` (one piece of a door garland) are ready.

**`.banner`** (used twice, once high and once low)

- `mela.svg` fills the whole box at every screen size and keeps its shape. It is there only once.
- What does not fit is cut off. Its bottom, with the lamps, is always in view, and its middle stays in the middle.

**`.shade`** (over the picture, under the words)

- An even change from `rgb(24 10 48 / 90%)` at the top edge to `rgb(24 10 48 / 0%)` at the bottom edge.

**`.programme`**

- `toran.svg`, `48px` wide and `48px` high, starts in the top left corner and repeats across the box in one row, never down.

The given colours, `#180a30` for `.banner` and `#fffaf0` for `.programme`, stay under the pictures.

**Example:** on a wide laptop banner some sky is cut off at the top; on a narrow phone the sides are cut. The lamps show on both.

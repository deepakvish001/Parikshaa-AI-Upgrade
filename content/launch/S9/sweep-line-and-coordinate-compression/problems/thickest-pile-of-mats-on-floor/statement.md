Find the largest number of mats lying over one spot, and the area where that many overlap.

- There are `n` mats. Mat `i` covers the rectangle from `x = x1_i` to `x = x2_i` and `y = y1_i` to `y = y2_i`, with sides parallel to the axes.
- The **thickness** at a spot is the number of mats over it. Edges have no area, so mats that only touch do not pile up.

**Find the largest thickness anywhere, and the total area with this thickness.** The area may be in several separate pieces.

Write the function `thickest(mats)` that returns the thickness and the area.

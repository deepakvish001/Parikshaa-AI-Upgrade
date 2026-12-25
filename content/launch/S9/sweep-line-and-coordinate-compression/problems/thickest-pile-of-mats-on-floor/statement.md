Workers spread `n` rectangular mats on a godown floor to protect parcels. Mat `i` covers the rectangle from `x = x1_i` to `x = x2_i` and from `y = y1_i` to `y = y2_i`. The sides of the mats are parallel to the axes.

The **thickness** at a spot is the number of mats lying over it. Edges have no area, so two mats that only touch do not pile up.

**Find the largest thickness anywhere on the floor, and the total area of the floor that has this thickness.** The area may be in several separate pieces.

Write the function `thickest(mats)` that returns the thickness and the area.

The floor of a godown hall is a rectangle, `W` wide (along `x`) and `H` long (along `y`). A painter paints `n` straight bands on it, and every band runs **from one wall right across to the opposite wall**:

- type `1 a b`: the band covers all points with `x` from `a` to `b`, over the whole length of the hall;
- type `2 a b`: the band covers all points with `y` from `a` to `b`, over the whole width of the hall.

Bands can cross and overlap. The number of **coats** at a spot is the number of bands that cover it. Two identical bands are two coats. Edges have no area.

**Find the total area of the floor that has at least `k` coats.**

Write the function `coatArea(W, H, k, bands)` (in Python and C: `coat_area`) that returns this area.

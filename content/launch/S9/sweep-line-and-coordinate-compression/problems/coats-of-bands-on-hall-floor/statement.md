Find the area of a rectangular floor that has at least `k` coats of paint.

- The floor is `W` wide (along `x`) and `H` long (along `y`).
- There are `n` straight bands. Each runs **from one wall right across to the opposite wall**:
  - type `1 a b`: covers all points with `x` from `a` to `b`, over the whole length;
  - type `2 a b`: covers all points with `y` from `a` to `b`, over the whole width.

Bands can cross and overlap. The number of **coats** at a spot is the number of bands covering it. Two identical bands are two coats. Edges have no area.

**Find the total area with at least `k` coats.**

Write the function `coatArea(W, H, k, bands)` (in Python and C: `coat_area`) that returns this area.

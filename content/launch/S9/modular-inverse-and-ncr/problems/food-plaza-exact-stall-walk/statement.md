The floor of a station hall is a grid of tiles. A coolie stands on tile `(0, 0)` and must reach tile `(A, B)`. In one step he goes from `(x, y)` to `(x+1, y)` or to `(x, y+1)`, so every walk has the shortest possible length.

A food plaza covers all tiles with `x1 ≤ x ≤ x2` and `y1 ≤ y ≤ y2`. There is a stall on each of its tiles. The plaza does not touch the start column or row, nor the end column or row.

The coolie wants to pass **exactly `t` stalls**, counting every plaza tile that he steps on. `t = 0` means that he keeps out of the plaza.

**Count such walks.** Two walks differ if they visit different tiles. Print the count modulo `1000000007`.

Write the function `countWalks(A, B, x1, y1, x2, y2, t)` (in Python and C: `count_walks`).

On a grid you start at tile `(0, 0)` and must reach tile `(A, B)`. In one step you go from `(x, y)` to `(x+1, y)` or to `(x, y+1)`.

A food plaza covers all tiles with `x1 ≤ x ≤ x2` and `y1 ≤ y ≤ y2`, with a stall on each. The plaza does not touch the start column or row, nor the end column or row.

A walk must pass **exactly `t` stalls**, counting every plaza tile stepped on. `t = 0` means that it keeps out of the plaza.

**Count such walks.** Two walks differ if they visit different tiles. Print the count modulo `1000000007`.

Write the function `countWalks(A, B, x1, y1, x2, y2, t)` (in Python and C: `count_walks`).

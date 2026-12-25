A station platform is a floor of `R` rows and `C` columns of square tiles. `k` workers stand on it at second `0`. Several workers may share a tile.

Each second, **every** worker must take one step and stay on the platform:

- a porter (type `P`) steps to a tile that shares a side with his tile;
- a sweeper (type `S`) steps to a tile that touches his tile only at a corner.

A pair of workers **can meet** if you can choose the steps of both so that, at some second `t ≥ 0`, they are on the same tile.

**Count the pairs of workers that can meet.** Each pair is judged on its own.

Write the function `meetingPairs(kind, r, c)` (in Python and C: `meeting_pairs`). Worker `i` has type `kind[i]` and starts in row `r[i]`, column `c[i]`.

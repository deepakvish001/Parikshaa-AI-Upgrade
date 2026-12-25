At high jump practice the coach has a fixed plan of `n` bar heights `h[1], h[2], ..., h[n]`. The bar is set to these heights in this order. The heights can go up and down.

There are `q` athletes. Athlete `j` has a reach `r[j]`: she clears a height if it is at most `r[j]`, and misses it otherwise. Each athlete makes one attempt at every height of the plan, in order. **After her third miss in total, she leaves.** The misses do not have to be in a row.

**For each athlete, find how many heights she clears.** Athletes do not affect each other.

Write the function `heightsCleared(n, h, q, r)` (in Python and C: `heights_cleared`) that returns the `q` counts.

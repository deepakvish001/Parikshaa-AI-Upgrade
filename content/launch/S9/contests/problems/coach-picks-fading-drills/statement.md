From `n` drills, run **exactly** `k` different ones, one after another. **Find the largest total of points you can get.** You choose both the drills and their order.

- Drill `i` gives `v[i]` points if it is run first.
- Every drill run before it makes it lose `d[i]` points. So in place `t` it gives `v[i] - d[i] · (t - 1)` points.
- This value can be negative, and you still have to run `k` drills.

Write the function `bestTraining(v, d, k)` (in Python and C: `best_training`) that returns the total.

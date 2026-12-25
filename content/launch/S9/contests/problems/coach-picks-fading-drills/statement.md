Coach Arvind has `n` drills and time to run **exactly** `k` different ones, one after another. Drill `i` gives `v[i]` points if it is run first. Every drill run before it makes it lose `d[i]` points of value. So in place `t` of the evening it gives `v[i] - d[i] · (t - 1)` points. This can be negative, and the coach still has to run `k` drills.

**Find the largest total of points over the evening.** The coach chooses both the drills and their order.

Write the function `bestTraining(v, d, k)` (in Python and C: `best_training`) that returns the total.

Coach Iqbal has the log of one long training run: `n` laps over different routes, in order. Lap `i` was `d[i]` metres long and took `t[i]` seconds.

A **stretch** is one or more laps in a row. Its **pace** is its total time divided by its total length, in seconds per metre; a smaller pace is better. The coach lists all `n (n + 1) / 2` stretches from the smallest pace to the largest. Stretches with equal pace all stay in the list.

**Find the pace of the `k`-th stretch in this list.** An absolute or relative error up to `10^-6` is accepted.

Write the function `kthPace(n, k, d, t)` (in Python and C: `kth_pace`) that returns it.

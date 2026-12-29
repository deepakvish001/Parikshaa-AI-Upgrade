There are `n` counters and `n` clerks. Clerk `k` belongs to counter `k`, but they are mixed up: the clerk at counter `i` is clerk `p[i]`, and every clerk sits at exactly one counter.

Two kinds of change are allowed:

- **rotation:** choose any three different counters; their clerks move around in a circle, so each of the three gets a new counter among these three;
- **swap:** two clerks exchange counters.

Every clerk must reach their own counter.

**First use as few swaps as possible. Among all ways with that many swaps, use as few rotations as possible.** Find both numbers.

Write the function `restoreCounters(p)` (in Python and C: `restore_counters`) that returns the number of swaps and the number of rotations.

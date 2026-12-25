A booking hall has `n` ticket counters and `n` clerks. Clerk `k` belongs to counter `k`. After a festival rush they are mixed up: the clerk at counter `i` is clerk `p[i]`, and every clerk sits at exactly one counter.

Two kinds of change are allowed:

- **rotation:** choose any three different counters; their clerks move around in a circle, so each of the three gets a new counter among these three;
- **swap:** two clerks exchange counters. Only the station master can order this.

Every clerk must reach his own counter.

**First use as few swaps as possible. Among all ways with that many swaps, use as few rotations as possible.** Find both numbers.

Write the function `restoreCounters(p)` (in Python and C: `restore_counters`) that returns the number of swaps and the number of rotations.

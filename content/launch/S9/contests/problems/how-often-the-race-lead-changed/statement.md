Asha and Bela race each other along a long road, starting together from the same line at time `0`. Their GPS watches report each run as a list of stretches: `d s` means "for the next `d` seconds, run at `s` metres per second". Both runs last exactly the same total time.

The **leader** is the runner who is strictly ahead. When the two are level, nobody leads. The **lead changes** when one runner is the leader and, the next time anybody is the leader, it is the other one. It does not matter how long they were level in between. The first time someone takes the lead is not a change.

**Count how many times the lead changes.**

Write the function `leadChanges(n, m, asha, bela)` (in Python and C: `lead_changes`) that returns the count. `asha` holds `n` pairs `(d, s)` and `bela` holds `m` pairs.

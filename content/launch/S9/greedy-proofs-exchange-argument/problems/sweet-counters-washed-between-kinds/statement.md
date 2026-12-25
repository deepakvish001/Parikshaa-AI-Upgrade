A sweet stall at the Dussehra mela has `n` orders to prepare. Order `i` keeps one counter busy from minute `s` to minute `e`, and it is a sweet of kind `g`. At minute `e` the order is over.

A counter does one order at a time. If its next order is of the **same kind** as its last one, it can start as soon as the last one is over. If the kind is **different**, the counter must first be washed, so the next order can start only at minute `e + c` or later. A counter that has not been used yet is clean.

**Find the fewest counters needed to prepare all the orders at their given times.**

Write the function `fewestCounters(c, s, e, g)` (in Python and C: `fewest_counters`).

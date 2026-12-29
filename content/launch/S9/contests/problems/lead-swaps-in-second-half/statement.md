At half time, Red has `p` points and Blue has `q`, with Red **ahead** (`p > q`). At the end Red has `a` points and Blue has `b`.

In the second half the score changes one step at a time: one team gets one or more points, and the other gets none.

A **lead swap** happens when a team goes strictly ahead and the last team that was strictly ahead was the other one. A level score in between changes nothing.

**The order of the points is not known. Find the largest number of lead swaps the second half can have had.**

Write the function `maxSwaps(p, q, a, b)` (in Python and C: `max_swaps`). The input has several matches; answer each one.

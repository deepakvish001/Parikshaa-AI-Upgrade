At half time of a school kabaddi match, the Red team has `p` points and the Blue team has `q` points, with Red **ahead** (`p > q`). At the end of the match Red has `a` points and Blue has `b`.

In the second half the score changes one step at a time: one team gets one or more points, and the other team gets none.

A **lead swap** happens when a team goes strictly ahead and the last team that was strictly ahead was the other one. A level score in between changes nothing.

**Nobody kept the order of the points. Find the largest number of lead swaps the second half can have had.**

Write the function `maxSwaps(p, q, a, b)` (in Python and C: `max_swaps`). The input has several matches; answer each one.

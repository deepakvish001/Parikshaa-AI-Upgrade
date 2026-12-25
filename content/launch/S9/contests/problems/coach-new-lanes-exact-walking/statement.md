Coach Meena has `n` athletes standing in lanes `1, 2, ..., n`, one in each lane. For the warm-up she gives everyone a new lane. Again each lane gets exactly one athlete, and an athlete may keep the old lane.

An athlete who moves from lane `i` to lane `p[i]` walks `|p[i] - i|` lane widths. The coach wants the walking of all athletes together to be **exactly** `s`.

**Find any such choice of new lanes, or say that there is none.**

Write the function `newLanes(n, s)` (in Python and C: `new_lanes`) that returns `p`.

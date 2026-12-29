`n` athletes stand in lanes `1, 2, ..., n`, one in each lane. Give everyone a new lane: again each lane gets exactly one athlete, and an athlete may keep the old lane.

An athlete who moves from lane `i` to lane `p[i]` walks `|p[i] - i|` lane widths. The walking of all athletes together must be **exactly** `s`.

**Find any such choice of new lanes, or say that there is none.**

Write the function `newLanes(n, s)` (in Python and C: `new_lanes`) that returns `p`.

`n` students stand on a straight line, and student `i` is at position `x[i]` metres, with `x[1] ≤ x[2] ≤ … ≤ x[n]`. Several may stand at the same spot.

In the end there must be **at least** `d` metres between every two neighbours: student `i + 1` must be at least `d` metres ahead of student `i`. Students cannot pass each other.

All start walking at the same moment. Each may walk forward or backward, at most 1 metre per second, and may stop anywhere, also at a fraction of a metre. **Flag bearers** must not move at all.

**Find the smallest time `T` in seconds in which the gaps can be made correct, and return `2 × T`.** It is always a whole number. Return `-1` if it cannot be done in any time.

Write the function `twiceShortestTime(n, d, x, flag)` (in Python and C: `twice_shortest_time`), where `flag[i]` is `1` for a flag bearer and `0` otherwise.

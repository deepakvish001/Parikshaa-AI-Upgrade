Before the march past, `n` students stand on one long straight line. Student `i` is at position `x[i]` metres. They are numbered in the order in which they stand, so `x[1] ≤ x[2] ≤ … ≤ x[n]`. Several students may be crowded at the same spot.

The coach wants **at least** `d` metres between every two neighbours: student `i + 1` must end up at least `d` metres ahead of student `i`. Students cannot pass each other.

All students start walking at the same moment. Each may walk forward or backward, at most 1 metre per second, and may stop anywhere, also at a fraction of a metre.

Some students are **flag bearers**. They already stand on their chalk marks and must not move at all.

**Find the smallest time `T` in seconds in which the gaps can be made correct, and return `2 × T`.** It can be shown that `2 × T` is always a whole number. Return `-1` if it cannot be done in any time.

Write the function `twiceShortestTime(n, d, x, flag)` (in Python and C: `twice_shortest_time`), where `flag[i]` is `1` for a flag bearer and `0` otherwise.

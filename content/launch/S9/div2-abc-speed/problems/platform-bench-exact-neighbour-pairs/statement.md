A long bench on platform 2 has `n` seats in one row. Exactly `k` passengers must sit on it, one in a seat. A **neighbour pair** is two seats next to each other that are both taken.

**Make a seating plan with exactly `p` neighbour pairs.** The plan is a string of `n` characters: `1` for a taken seat and `0` for an empty one. If no such plan exists, the answer is `-1`.

Many plans may be correct. Print any one of them.

Write the function `seatPlan(n, k, p)` (in Python and C: `seat_plan`) that returns the plan, or the string `-1`.

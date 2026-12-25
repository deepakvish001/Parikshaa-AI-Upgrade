A long aisle has `n` shelves numbered `1` to `n`. A trolley stands at one shelf and two workers push it in turns. From shelf `i` a worker may push it to any shelf `j` with `i + lo[i] ≤ j ≤ i + hi[i]` and `j ≤ n`. The worker who has no allowed push **loses**. Both play as well as they can.

**Find how many starting shelves are winning for the worker who moves first, and the smallest shelf he should push to when the trolley starts at shelf `1`.** A winning push is one after which the other worker surely loses. If shelf `1` is not winning, that second number is `-1`.

Write the function `trolleyGame(lo, hi)` (in Python and C: `trolley_game`) that returns the two numbers.

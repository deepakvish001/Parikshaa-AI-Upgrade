A college holds an endurance run on a circular track that is `L` metres long. All `n` runners start at the same line, run in the same direction, and stop when the final whistle blows. Runner `i` has covered `d[i]` metres by then.

For the report, the coach looks at **every pair** of runners and writes down how many **full laps** one is ahead of the other: if their distances differ by `x` metres, that number is `x / L` rounded down.

**Find the sum of these numbers over all pairs.**

Write the function `totalLaps(n, L, d)` (in Python and C: `total_laps`) that returns the sum.

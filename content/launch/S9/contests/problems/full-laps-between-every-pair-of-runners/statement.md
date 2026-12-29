On a circular track `L` metres long, `n` runners start at the same line and run in the same direction. Runner `i` has covered `d[i]` metres when the run ends.

For **every pair** of runners, take how many **full laps** one is ahead of the other: if their distances differ by `x` metres, that number is `x / L` rounded down.

**Find the sum of these numbers over all pairs.**

Write the function `totalLaps(n, L, d)` (in Python and C: `total_laps`) that returns the sum.

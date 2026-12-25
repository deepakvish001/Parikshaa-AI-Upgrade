`n` wrestlers sleep in a long hostel hall with beds `1` to `n` in one row. Every morning the warden moves all of them by the same chart: whoever slept in bed `i` sleeps in bed `p[i]` the next night. The chart `p` contains every bed number exactly once.

Two wrestlers are **neighbours** on a night if their beds have numbers that differ by `1`.

This goes on for ever. **Count the pairs of wrestlers who are neighbours on at least one night**, the first night included. A pair is counted once, however often it meets.

Write the function `neighbourPairs(n, p)` (in Python and C: `neighbour_pairs`) that returns this count.

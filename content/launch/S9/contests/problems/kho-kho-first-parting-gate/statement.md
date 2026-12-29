A lane has 30 gates, numbered `0` to `29`, and each runner has a code. At gate `g`, a runner goes **left** if bit `g` of the code is `0`, and **right** if it is `1`. A bit is one binary digit; bit `0` is the lowest, so gate `0` comes first.

Two runners start together and stay together until the first gate where they go different ways. If that is gate `g`, the pair earns `2^g` points. Two runners with the same code never part, and their pair earns `0`.

**Find the total points of all pairs of runners.**

Write the function `splitScore(codes)` (in Python and C: `split_score`) that returns this total.

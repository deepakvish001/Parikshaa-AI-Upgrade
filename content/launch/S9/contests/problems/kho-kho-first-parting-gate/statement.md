Coach Meena has a warm-up lane for her kho-kho runners. The lane has 30 gates, numbered `0` to `29`. Each runner wears a band with a code. At gate `g`, a runner goes **left** if bit `g` of the code is `0`, and **right** if it is `1`. Bit `0` is the lowest bit, so gate `0` comes first.

Two runners start together. They stay together until the first gate where they go different ways. If that is gate `g`, the pair earns `2^g` points. Two runners with the same code never part, and their pair earns `0`.

**Find the total points of all pairs of runners.**

Write the function `splitScore(codes)` (in Python and C: `split_score`) that returns this total.

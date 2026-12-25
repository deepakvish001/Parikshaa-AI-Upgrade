In a kho-kho drill, a runner runs along a very long lane of squares `1, 2, 3, ...`. The runner picks a start delay `d`, a whole number from `0` to `D`. After that the run is fixed: the runner is in square `x` exactly at second `x + d`.

There are `n` chasers. Chaser `i` watches the squares from `l` to `r`, but only during the seconds from `s` to `e` (all ends included). The chaser **tags** the runner if at some second the runner is in a watched square while the chaser is watching. One chaser can tag at most once, and a tag does not stop the run.

**Find the fewest chasers that can tag the runner, over all allowed delays, and the smallest delay that gets this number.**

Write the function `quietStart(watches, D)` (in Python and C: `quiet_start`), where each watch is `l, r, s, e`. It returns the number of tags and the delay.

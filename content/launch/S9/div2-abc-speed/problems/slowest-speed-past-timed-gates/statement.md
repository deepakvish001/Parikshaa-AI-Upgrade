A goods train must cross `n` sections of track, one after another. Section `i` is `d[i]` units long. It starts with a signal that turns green only at minutes that are multiples of `p[i]` (minute `0`, `p[i]`, `2·p[i]` and so on).

The driver picks one whole number `v`, the speed for the full trip. The train then takes `d[i] / v` minutes, **rounded up**, to cross section `i`. It stands at signal `i` until a green minute and leaves at once. If it arrives exactly at a green minute, it does not wait.

The train is at signal `1` at minute `0`. **Find the smallest speed `v` with which it reaches the end of section `n` at minute `H` or earlier.** If no speed can do that, the answer is `-1`.

Write the function `minSpeed(H, d, p)` (in Python and C: `min_speed`) that returns this speed.

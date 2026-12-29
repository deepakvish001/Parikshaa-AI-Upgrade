`n` athletes stand on `n` spots, one on each spot. The athlete on spot `i` at the start has the letter `s[i]`. Many athletes may have the same letter.

At every whistle, all athletes move at the same time: the athlete on spot `i` runs to spot `p[i]`. No two spots send athletes to the same place.

A target string `t` says that spot `i` should show the letter `t[i]`.

**Find the smallest number of whistles `k ≥ 0` after which the spots show exactly `t`, or `-1` if they never do.** Only the letters can be seen. The answer can be far bigger than 64 bits, and it must be printed exactly.

Write the function `earliestWhistle(n, p, s, t)` (in Python and C: `earliest_whistle`) that returns this number.

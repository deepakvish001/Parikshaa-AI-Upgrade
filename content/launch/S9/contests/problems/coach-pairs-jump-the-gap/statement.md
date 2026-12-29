A string `s` shows a row of spots: `1` is a spot with a player and `0` is an empty spot. A target string `t` of length `m` is also given.

One move: two players side by side jump together over an empty spot next to them. So three spots `110` may become `011`, and `011` may become `110`. There is no other move.

A **stretch** is `m` spots of `s` in a row. It is good if some number of moves (maybe zero), made only inside the stretch, turns it into `t`. Every stretch is tried on its own, starting from `s`.

**Count the good stretches.**

Write the function `countStretches(s, t)` (in Python and C: `count_stretches`) that returns the count.

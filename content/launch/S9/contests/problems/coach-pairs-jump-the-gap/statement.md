A kho-kho coach draws a row of spots. A string `s` shows the row: `1` is a spot with a player and `0` is an empty spot.

In the drill, two players sitting side by side may jump together over an empty spot next to them. So three spots `110` may become `011`, and `011` may become `110`. There is no other move.

The coach has a target picture `t` of length `m`. A **stretch** is `m` spots of `s` in a row. A stretch is good if some number of moves (maybe zero), made only inside the stretch, turns it into `t`. Every stretch is tried on its own, starting from `s`.

**Count the good stretches.**

Write the function `countStretches(s, t)` (in Python and C: `count_stretches`) that returns the count.

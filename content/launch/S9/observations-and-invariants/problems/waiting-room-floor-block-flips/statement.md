The waiting room floor has `h` rows and `w` columns of tiles. Each tile shows its white side or its dark side. At the start all tiles are white.

Then `q` changes happen, one after another. Change `i` turns over the single tile in row `r[i]`, column `c[i]`.

The cleaner has a machine that turns over **all four tiles of any 2 × 2 square** at once. The square must lie fully on the floor. The machine may be used any number of times.

**After each change, decide whether the machine could make the whole floor white again.** The machine is only imagined here: the floor keeps its tiles for the next change.

Write the function `cleanableAfter(h, w, r, c)` (in Python and C: `cleanable_after`) that returns a string of `q` letters: `Y` or `N` for each change.

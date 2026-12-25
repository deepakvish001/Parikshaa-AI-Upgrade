There are `n` posts in a line on a platform. Post `i` has `a[i]` suitcases. Two porters, Raju and Shyam, pick a **block** of neighbouring posts `l..r` and play on it. Posts outside the block are ignored.

They take turns, Raju first. In one turn a porter picks one suitcase that is not yet at post `r` and carries it forward (towards `r`) by `1`, `3`, `5` or any other **odd** number of posts, but never past post `r`. A porter who cannot move loses.

**Count the blocks `(l, r)` with `1 ≤ l ≤ r ≤ n` on which Raju wins, when both play as well as possible.**

Write the function `countWins(a)` (in Python and C: `count_wins`) that returns this count.

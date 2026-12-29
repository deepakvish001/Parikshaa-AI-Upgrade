There are `n` posts in a line. Post `i` has `a[i]` suitcases. Two players, Raju and Shyam, play on a **block** of neighbouring posts `l..r`. Posts outside the block are ignored.

They take turns, Raju first. In one turn a player picks one suitcase that is not yet at post `r` and carries it forward (towards `r`) by `1`, `3`, `5` or any other **odd** number of posts, but never past post `r`. A player who cannot move loses.

**Count the blocks `(l, r)` with `1 ≤ l ≤ r ≤ n` on which Raju wins, when both play as well as possible.**

Write the function `countWins(a)` (in Python and C: `count_wins`) that returns this count.

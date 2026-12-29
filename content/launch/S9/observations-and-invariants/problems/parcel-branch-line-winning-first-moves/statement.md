`n` stations form a tree rooted at station `1`. Every other station `v` has one **next station** `p[v]` on the way to station `1`. Station `v` holds `a[v]` parcels.

Two players take turns. In one turn a player picks a station `v` other than `1` that has parcels, and sends **any number of them, at least one**, to `p[v]`. Parcels at station `1` never move again. The player who cannot move loses.

**Count the winning first moves.** A move is a pair (station, number of parcels sent). It is winning if the first player can still be sure to win after making it, however the other one plays. If the first player cannot win, the answer is `0`.

Write the function `winningMoves(n, p, a)` (in Python and C: `winning_moves`) that returns this count.

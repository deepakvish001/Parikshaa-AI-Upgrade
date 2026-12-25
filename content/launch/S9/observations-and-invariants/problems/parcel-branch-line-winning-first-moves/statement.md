A railway network has `n` stations and forms a tree rooted at the junction, station `1`. Every other station `v` has one **next station** `p[v]` on the way to the junction. Station `v` holds `a[v]` parcels.

Two clerks take turns. In one turn a clerk picks a station `v` other than `1` that has parcels, and sends **any number of them, at least one**, to `p[v]`. Parcels at station `1` never move again. The clerk who cannot move loses.

**Count the winning first moves.** A move is a pair (station, number of parcels sent). It is winning if the first clerk can still be sure to win after making it, however the other one plays. If the first clerk cannot win, the answer is `0`.

Write the function `winningMoves(n, p, a)` (in Python and C: `winning_moves`) that returns this count.

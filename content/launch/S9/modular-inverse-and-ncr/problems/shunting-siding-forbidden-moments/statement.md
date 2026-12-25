An engine works on a dead-end siding. There are `n` wagons to be pushed in, one after another. At any time it may also pull the last wagon out again. So the work is a list of `2n` moves: `n` pushes (`IN`) and `n` pulls (`OUT`). A pull is possible only when the siding has a wagon.

After some moves, `i` pushes and `j` pulls have been done. The signal cabin gives a list of `k` **red moments** `(i, j)`. The list of moves must never reach a red moment.

**Count the lists of moves that are possible and never reach a red moment.** Two lists differ if some move differs. Print the count modulo `1000000007`.

Write the function `countShunts(n, k, red)` (in Python and C: `count_shunts`).

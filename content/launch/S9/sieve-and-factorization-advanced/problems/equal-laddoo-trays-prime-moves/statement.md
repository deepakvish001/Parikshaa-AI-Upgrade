A sweet stall has `n` trays. Tray `i` holds `a_i` laddoos. Before the puja, all trays must hold the **same** number of laddoos.

In one **move** you choose one tray and one prime number `p`, and do one of these:

- multiply the number of laddoos in that tray by `p` (the kitchen sends more), or
- divide it by `p`, only if it divides exactly (the laddoos are packed away).

The final number can be any positive integer. **Find the smallest total number of moves that makes all trays equal.**

Write the function `minMoves(n, a)` (in Python and C: `min_moves`) that returns this number.

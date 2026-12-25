Two pharmacy interns, Ravi and Sana, play a game during the night shift. There are `n` strips, and strip `i` has `a[i]` tablets.

They take turns, and Ravi starts. In one turn a player picks **one strip** and removes **at least 1 and at most `k`** tablets from it. The player who has no tablet to remove loses. Both play as well as possible.

A first move is a pair (strip, number of tablets). It is **winning** if Ravi still wins after making it.

**Count Ravi's winning first moves.**

Write the function `winningMoves(a, k)` (in Python and C: `winning_moves`) that returns the count.

There are `n` piles; pile `i` has `a[i]` parcels. Two players take turns. In one turn a player picks one pile with at least `2` parcels and carries away at least `1` and at most **half** of it (rounded down). The player who cannot move loses. Both play as well as they can.

**Count the winning first moves: the pairs (pile, number taken) after which the second player surely loses.** Piles with the same size are different piles.

Write the function `countWinningTakes(a)` (in Python and C: `count_winning_takes`).

A depot in Indore has `n` piles of parcels; pile `i` has `a[i]` parcels. Two couriers take turns. In one turn a courier picks one pile with at least `2` parcels and carries away at least `1` and at most **half** of it (rounded down). The courier who cannot move loses. Both play as well as they can.

**Count the winning first moves: the pairs (pile, number taken) after which the second courier surely loses.** Piles with the same size are different piles.

Write the function `countWinningTakes(a)` (in Python and C: `count_winning_takes`).

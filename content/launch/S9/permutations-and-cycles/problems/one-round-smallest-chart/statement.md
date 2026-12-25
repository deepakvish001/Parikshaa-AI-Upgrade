A godown has `n` shelves and one courier cart. A chart `p[1..n]` of different numbers says: from shelf `i` the cart goes to shelf `p[i]`. At present the chart may split the shelves into several separate rounds.

The manager wants **one single round** that visits all `n` shelves. To change the chart, you swap two of its entries `p[i]` and `p[j]`. You must use **as few swaps as possible**.

**Among all charts that are one round and can be made with that fewest number of swaps, print the lexicographically smallest.** Chart `A` is smaller than chart `B` if, at the first shelf where they differ, `A` has the smaller number.

Write the function `oneRound(n, p)` (in Python and C: `one_round`) that returns the new chart.

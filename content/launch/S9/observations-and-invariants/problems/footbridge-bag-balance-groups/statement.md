A junction has `n` platforms and `m` footbridges. Footbridge `j` joins platforms `u[j]` and `v[j]`. Platform `i` has a bag balance `b[i]`: a positive number means extra bags, a negative number means missing bags, and `0` is correct.

Coolies work in pairs, one at each end of a footbridge. In one move they pick a footbridge and either **both add one bag** at their ends or **both remove one bag**. So the two balances rise by 1 together, or fall by 1 together. Balances may go far above or below zero on the way.

A **group** is a largest set of platforms that are connected to each other by footbridges. A platform with no footbridge is a group of its own.

**Count the groups in which the balances can never all become `0`**, however many moves are made.

Write the function `stuckGroups(n, b, u, v)` (in Python and C: `stuck_groups`) that returns this count.

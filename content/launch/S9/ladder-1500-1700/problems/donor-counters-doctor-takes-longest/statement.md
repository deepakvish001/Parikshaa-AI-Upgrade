`n` donors stand in a row, and donor `i` needs `t` minutes of paperwork. The row is cut into at most `k` groups of **neighbours**, one group for each counter.

In every group, a doctor takes the donor with the largest `t` and does that paperwork. The counter does all the others. So a counter's work is the sum of its group minus the largest value in it.

**Cut the row so that the busiest counter has as little work as possible, and find that amount.**

Write the function `busiestCounter(n, k, t)` (in Python and C: `busiest_counter`) that returns it.

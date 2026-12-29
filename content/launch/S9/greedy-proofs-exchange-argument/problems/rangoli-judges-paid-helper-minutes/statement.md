You have `n` jobs, done one at a time, starting at minute `0`. Job `i` takes `t` minutes and **must be finished by minute `d`**. You may do the jobs in any order.

For job `i`, every minute bought from a helper costs `c` rupees and makes that job one minute shorter. At most `h` minutes can be bought for it, where `h` is smaller than `t`. Only whole minutes can be bought.

**Find the least money you must pay so that every job is finished in time, or `-1` if it cannot be done.**

Write the function `leastCost(t, d, c, h)` (in Python and C: `least_cost`).

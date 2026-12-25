Meera has to make `n` rangolis in the society, one at a time, starting at minute `0`. Rangoli `i` takes her `t` minutes alone, and its judge comes at minute `d`: **it must be finished by minute `d`**. She may make the rangolis in any order.

A helper can join her on any rangoli. For rangoli `i`, every minute bought from the helper costs `c` rupees and makes that rangoli one minute shorter. At most `h` minutes can be bought for it, where `h` is smaller than `t`. Only whole minutes can be bought.

**Find the least money Meera must pay so that every rangoli is finished in time, or `-1` if it cannot be done.**

Write the function `leastCost(t, d, c, h)` (in Python and C: `least_cost`).

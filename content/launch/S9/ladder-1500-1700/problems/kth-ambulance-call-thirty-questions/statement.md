An ambulance control room has `n` ambulances. Each has a different **badge number** from `0` to `2^30 − 1`. You cannot see the badge numbers.

Every morning there is a **day key** `y`. The **priority** of an ambulance is `badge XOR y`. Ambulances are called in increasing order of priority, so the first call goes to the smallest priority.

You may question the register with `ask(lo, hi)`. It returns how many badge numbers lie from `lo` to `hi`, both included. **You may call `ask` at most 30 times.**

**Find the badge number of the ambulance that is called k-th.**

Write the function `findBadge(n, y, k)` (in Python and C: `find_badge`) that returns that badge number. The function `ask` is already given to you. If you call it more than 30 times, the program prints `Too many questions` and the test fails.

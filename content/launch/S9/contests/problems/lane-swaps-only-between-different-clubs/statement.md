`n` athletes are on the start line in lanes `1` to `n`, one in each lane, but mixed up. The athlete now in lane `i` belongs in lane `b[i]`, and runs for club `c[i]`. All values of `b` are different.

A marshal can swap the places of two athletes, in any two lanes. To stop arguments, the marshal **only swaps two athletes of different clubs**.

**Find the smallest number of swaps that puts every athlete in the right lane, or `-1` if it cannot be done.**

Write the function `minSwaps(n, b, c)` (in Python and C: `min_swaps`) that returns it.

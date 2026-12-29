There are `n` athletes in a line, and athlete `i` has a code `a[i]`: bit `k` of the code is `1` if the athlete is entered in event `k`. There are up to 20 events, numbered `0` to `19`.

The only change allowed: take two **neighbours** who have **no event in common** (`x AND y = 0`) and swap them. You may do this as many times as you like.

**Find the lexicographically smallest line of codes that you can reach.** A line is smaller than another if it has the smaller code at the first place where they differ.

Write the function `smallestOrder(n, a)` (in Python and C: `smallest_order`) that returns the codes in the new order.

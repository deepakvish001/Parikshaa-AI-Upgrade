There are `n` food stalls in a row, and stall `i` has a code `a_i`. Every prime number that divides `a_i` stands for one ingredient used at that stall. A stall with code `1` uses none.

A visitor has a diet number `x`: the primes that divide `x` are the ingredients to be careful with. The visitor accepts a stall only if **exactly one** prime number divides both `a_i` and `x`. How many times that prime divides them does not matter.

You get `q` visitors. **For each visitor `(l, r, x)`, count the accepted stalls among stalls `l, l+1, ..., r`.**

Write the function `countOne(n, a, q, l, r, x)` (in Python and C: `count_one`) that returns the `q` counts in order.

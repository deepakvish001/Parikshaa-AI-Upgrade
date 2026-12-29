There are `n` halwais (sweet makers), and halwai `i` has made `a_i` pedas. Any **two different halwais** form a pair. The pair `(i, j)` has box size `gcd(a_i, a_j)`, and earns that many rupees of bonus.

The bonus is paid to only `K` pairs: the `K` pairs with the **largest** box sizes. Pairs are counted by halwais, not by numbers: two pairs with the same numbers of pedas are still two different pairs, and each pair is counted once.

**Find the total bonus paid.**

Write the function `topSum(n, k, a)` (in Python and C: `top_sum`) that returns the total.

At a sweet fair there are `n` halwais. Halwai `i` has made `a_i` pedas. Any **two different halwais** can set up a shared stall: they pack all their pedas into boxes of one common size, with nothing left over, and they use the largest size possible. So the pair `(i, j)` has box size `gcd(a_i, a_j)`, and earns that many rupees of bonus.

The organiser pays the bonus to only `K` pairs: the `K` pairs with the **largest** box sizes. Pairs are counted by halwais, not by numbers: two pairs with the same numbers of pedas are still two different pairs, and each pair is counted once.

**Find the total bonus paid.**

Write the function `topSum(n, k, a)` (in Python and C: `top_sum`) that returns the total.

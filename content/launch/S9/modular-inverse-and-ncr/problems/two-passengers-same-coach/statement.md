A train has `n` coaches in a row, and coach `i` carries `c[i]` passengers. The railway holds a lucky draw over a block of coaches from `l` to `r`: **two different passengers** are picked from that block, and every such pair is equally likely.

**For each draw, find the probability that both winners sit in the same coach.**

The probability is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007, where `Q^(-1)` is the number with `Q * Q^(-1) = 1` modulo 1000000007. If the block has fewer than 2 passengers, no draw is possible: the answer is `-1`.

Write the function `sameCoach(n, c, left, right)` (in Python and C: `same_coach`) that returns one answer for each draw, in order.

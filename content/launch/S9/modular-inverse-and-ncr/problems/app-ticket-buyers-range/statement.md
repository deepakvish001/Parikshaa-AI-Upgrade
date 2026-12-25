`n` passengers arrive at a station. Each of them buys the ticket **on the app with probability `a/b`**, and otherwise at the counter. They choose independently of each other.

The station master asks `q` questions. A question `l r` asks: **what is the probability that the number of passengers who use the app is at least `l` and at most `r`?**

A probability is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007, where `Q^(-1)` is the inverse of `Q` under that modulus.

Write the function `chances(n, a, b, lo, hi)` that returns the answers to the questions `(lo[k], hi[k])` in order.

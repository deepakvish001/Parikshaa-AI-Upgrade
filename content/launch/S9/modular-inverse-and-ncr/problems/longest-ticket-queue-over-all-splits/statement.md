A station has `n` ticket counters, numbered `1` to `n`. `S` passengers are standing in the queues. A **crowd picture** says how many people stand at each counter. Counters are different from each other, but the passengers are not: only the numbers matter. So a picture is a list of `n` non-negative integers with sum `S`.

In every picture, look at the **longest queue**: the largest of the `n` numbers.

**Add up the longest queue over all crowd pictures.** Print the sum modulo `1000000007`.

Write the function `totalLongest(n, S)` (in Python and C: `total_longest`).

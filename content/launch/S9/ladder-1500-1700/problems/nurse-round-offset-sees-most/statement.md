A nurse makes a round every `P` minutes. You choose a whole number `x` with `0 ≤ x < P`, and the rounds are at minutes `x`, `x + P`, `x + 2P` and so on, without end.

There are `n` patients. Patient `i` is awake from minute `l` to minute `r`, both included. The patient is **met** if at least one round falls in that time.

**Find the largest number of patients that can be met, and how many values of `x` reach it.**

Write the function `bestOffset(n, P, l, r)` (in Python and C: `best_offset`) that returns both numbers.

There are `n` colour pots in one row, at positions `1` to `n`. Pot `i` holds `a_i` grams of colour.

You pick **two different pots**, at positions `i < j`. Let `g = gcd(a_i, a_j)`: the largest cup size that empties both pots with nothing left over. The pair gets `g · (j − i)` points.

**Find the largest number of points any pair can get.**

Write the function `bestScore(n, a)` (in Python and C: `best_score`) that returns it.

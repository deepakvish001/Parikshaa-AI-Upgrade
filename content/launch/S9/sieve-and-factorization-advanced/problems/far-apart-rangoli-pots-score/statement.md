A rangoli team keeps `n` colour pots in one row, at positions `1` to `n`. Pot `i` holds `a_i` grams of colour.

The team picks **two different pots**, at positions `i < j`. The pair can fill cups of one size that empties both pots with nothing left over, and the largest such size is `g = gcd(a_i, a_j)`. The judges give the pair `g · (j − i)` points: big cups and a long walk between the pots both look good.

**Find the largest number of points any pair can get.**

Write the function `bestScore(n, a)` (in Python and C: `best_score`) that returns it.

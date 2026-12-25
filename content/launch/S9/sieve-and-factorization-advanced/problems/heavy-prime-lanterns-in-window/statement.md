At the lantern festival, sky lanterns are numbered with positive integers. A lantern with number `x` is called **heavy** if `x` has a prime factor `p` with `p · p > x`. In words: one prime inside `x` is bigger than the square root of `x`.

For example, `10` is heavy because `5 · 5 > 10`. `12` is not heavy: its primes are `2` and `3`, and `3 · 3 ≤ 12`. Lantern `1` has no prime factor, so it is not heavy.

Tonight the lanterns numbered `L` to `R` are in the sky. **Count the heavy lanterns among them.**

Write the function `heavyCount(L, R)` (in Python and C: `heavy_count`) that returns this count.

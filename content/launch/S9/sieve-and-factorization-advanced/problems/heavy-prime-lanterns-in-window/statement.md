A number `x` is called **heavy** if it has a prime factor `p` with `p · p > x`: one prime inside `x` is bigger than the square root of `x`.

For example, `10` is heavy because `5 · 5 > 10`. `12` is not heavy: its primes are `2` and `3`, and `3 · 3 ≤ 12`. The number `1` has no prime factor, so it is not heavy.

**Count the heavy numbers from `L` to `R`.**

Write the function `heavyCount(L, R)` (in Python and C: `heavy_count`) that returns this count.

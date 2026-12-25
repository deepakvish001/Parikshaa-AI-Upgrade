There are `n` diya packets in a row. Packet `i` has the number `a_i` printed on it.

The artist takes a **stretch**: some packets that are next to each other, from position `l` to position `r`. The stretch promises `P = a_l · a_(l+1) · ... · a_r` diyas. With `P` diyas he can make filled rectangles; a rectangle with `x` rows and `y` diyas in each row needs `x · y = P`. So the number of possible row counts `x` is the **number of divisors of `P`**.

A stretch is **grand** if it allows at least `K` different row counts.

**Count the grand stretches.** Two stretches are different if their `l` or their `r` differ.

Write the function `countGrand(n, k, a)` (in Python and C: `count_grand`) that returns the count.

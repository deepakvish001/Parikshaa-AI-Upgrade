A train may have any number of coaches `n` with `l ≤ n ≤ r`, in positions `1` to `n`. Exactly `k` of them are AC coaches, and **between any two AC coaches there must be at least `d` other coaches**.

A **layout** is a length `n` together with the set of positions of the AC coaches. Layouts with different lengths are different.

**For each of `q` plans, count the layouts, modulo 1000000007.** When `k = 0`, each length has exactly one layout.

Write the function `layouts(l, r, k, d)` that takes four lists of the same size, one entry for each plan, and returns the `q` answers in order.

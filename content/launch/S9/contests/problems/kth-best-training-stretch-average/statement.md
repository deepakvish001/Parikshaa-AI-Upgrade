`score[i]` is the number of points earned on day `i`. A **spell** is a block of consecutive days that is at least `L` days long, and its value is the average of its points.

List every possible spell from the highest average to the lowest. Spells on different days are different entries, even when their averages are equal.

**Find the average of the `k`-th spell in this list.** It is guaranteed that the list has at least `k` entries.

Write the function `kthAverage(n, L, k, score)` (in Python and C: `kth_average`) that returns it.

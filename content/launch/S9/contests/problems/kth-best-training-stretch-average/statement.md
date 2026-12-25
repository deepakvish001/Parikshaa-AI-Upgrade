Coach Harpal writes down one number after each day of training: the points `score[i]` that his pahalwan earned on day `i`.

A **spell** is a block of consecutive days that is at least `L` days long. The value of a spell is the average of its points. The coach writes every possible spell in one list, from the highest average to the lowest. Spells on different days are different entries, even when their averages are equal.

**Find the average of the `k`-th spell in this list.** It is guaranteed that the list has at least `k` entries.

Write the function `kthAverage(n, L, k, score)` (in Python and C: `kth_average`) that returns it.

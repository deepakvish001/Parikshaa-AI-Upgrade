There are `n` posts on a straight line, at `n` different points `x[i]` (in metres). A set of posts **fits** a whole number `G` when **the distance between any two of them is a multiple of `G`**. Two neighbouring posts can be `2·G` or `7·G` apart.

At most one post may be in a wrong place. **Find the largest `G` such that at least `n - 1` of the posts fit it together.**

Write the function `largestGap(x)` (in Python and C: `largest_gap`) that returns this `G`.

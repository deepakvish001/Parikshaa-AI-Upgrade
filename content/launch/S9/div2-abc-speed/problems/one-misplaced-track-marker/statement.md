A track gang planted `n` posts along a straight line, at `n` different points `x[i]` (in metres from the yard). The plan was: **the distance between any two correct posts is a multiple of one whole number `G`**. Posts may be missing in between, so two neighbouring posts can be `2·G` or `7·G` apart.

At most one post may be in a wrong place. **Find the largest `G` such that at least `n - 1` of the posts fit this plan together.**

Write the function `largestGap(x)` (in Python and C: `largest_gap`) that returns this `G`.

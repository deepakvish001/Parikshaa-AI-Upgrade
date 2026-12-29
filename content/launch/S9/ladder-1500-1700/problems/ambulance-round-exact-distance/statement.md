There are `n` posts on a straight road, at kilometres `1, 2, ..., n`. You start at post `1` and must visit **every post exactly once**; you may finish anywhere. You pass other posts freely: going from post `x` to post `y` adds `|x - y|` kilometres.

The total must be **exactly `d` kilometres**.

**Give an order of visit with total distance `d`, or `-1` if there is none.**

Write the function `planRound(n, d)` (in Python and C: `plan_round`) that returns the order of the posts, or an empty list. Any correct order is accepted.

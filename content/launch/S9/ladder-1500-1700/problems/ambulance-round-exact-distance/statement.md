There are `n` health posts on a straight road, at kilometres `1, 2, ..., n`. An ambulance stands at post `1`. It must visit **every post exactly once**, starting with post `1`, and it may finish anywhere. It drives past other posts freely: going from post `x` to post `y` adds `|x - y|` kilometres.

The service log must show a total of **exactly `d` kilometres**.

**Give an order of visit with total distance `d`, or `-1` if there is none.**

Write the function `planRound(n, d)` (in Python and C: `plan_round`) that returns the order of the posts, or an empty list. Any correct order is accepted.

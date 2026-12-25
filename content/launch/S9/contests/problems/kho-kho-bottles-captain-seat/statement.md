Coach Iqbal draws `n` squares in one row, numbered `1` to `n`. He seats `k` kho-kho chasers in `k` different squares. The captain is one of them, and she must sit in square `s`.

The chasers cut the empty squares into `k + 1` gaps: before the first chaser, between each two chasers next to each other, and after the last one. The coach then puts **exactly one water bottle in every gap**, on one empty square of that gap. So a seating in which some gap has no empty square allows no plan.

A plan is the set of chaser squares together with the set of bottle squares. **Count the plans, modulo `1000000007`.** The chasers other than the captain are not told apart.

Write the function `countPlans(n, k, s)` (in Python and C: `count_plans`) that returns this count.

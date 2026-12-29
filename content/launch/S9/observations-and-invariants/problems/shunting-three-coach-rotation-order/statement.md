`n` coaches stand in a line. Coach `i` from the front carries the number `coach[i]`. Two coaches may carry the same number.

You can take **three neighbouring coaches** `x y z` and put them back as `y z x`. No other change is possible. You can do this any number of times.

**Find the smallest order of numbers that the train can be brought to.** Order `A` is smaller than order `B` if, at the first place where they differ, `A` has the smaller number.

Write the function `smallestOrder(coach)` (in Python and C: `smallest_order`) that gives back this order.

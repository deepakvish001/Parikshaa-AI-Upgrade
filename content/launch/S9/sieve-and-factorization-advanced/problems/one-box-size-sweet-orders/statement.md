A sweet shop has `n` Diwali orders. Order `i` is for `a_i` laddoos. The shop will buy boxes of **one single size** `k`, a positive integer of its choice.

- A box holds at most `k` laddoos, and a box never mixes two orders. So order `i` needs `a_i / k` boxes, rounded up.
- Every box costs `c + k` rupees: `c` for the printing and `k` for the cardboard. A box that is not full costs the same.

**Choose `k` so that the total cost of all boxes is as small as possible.** Print `k` and the total cost. If several sizes give the same cost, choose the smallest `k`.

Write the function `bestBox(n, c, a)` (in Python and C: `best_box`) that returns the size and the cost.

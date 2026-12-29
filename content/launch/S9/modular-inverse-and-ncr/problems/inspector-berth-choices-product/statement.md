There are `n` coaches, and coach `i` has `a[i]` free berths. A **plan** picks exactly one free berth in **every** coach. Two plans are different if they differ in at least one coach.

There are `q` changes, one after another. A change `i v` means coach `i` now has `v` free berths. A change stays in force for all later changes.

**After each change, find the number of plans, modulo 1000000007.** If some coach has no free berth, there is no plan.

Write the function `planCounts(n, a, coach, value)` (in Python and C: `plan_counts`) that returns the `q` answers in order. The `k`-th change sets coach `coach[k]` to `value[k]`.

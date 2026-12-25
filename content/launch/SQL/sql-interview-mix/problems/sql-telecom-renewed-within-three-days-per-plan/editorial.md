## Problem

**Per plan, find the percentage of subscribers who renewed within 3 days after every expiry.**

## Understand The Problem

There are two levels: first decide each expiry, then decide each subscriber. The percentage is over people, not over recharges.

> **Note:** An expiry whose 3-day window is still open cannot be judged. Counting it as lost makes recent customers look like churn.

## Coming Up With The Solution

Take one subscriber with five `basic` expiries, four renewed and one missed, and a second with one renewed. **Why this example?** By expiries the answer is 5 of 6. By subscribers who always came back it is 1 of 2, or 50.0.

1. Keep the expiries whose window has closed.
2. Mark each with `EXISTS`: is there a later recharge by the deadline?
3. Per plan and subscriber, `MIN` of the marks is 1 only if all are 1.
4. Aggregate per plan.

## Writing The Solution

`EXISTS` returns 0 or 1, so `MIN` means "all" and `SUM` counts people. Multiply by `100.0` before dividing.

A `LEAD` version also works: give each recharge the next purchase date of the same subscriber, across all plans, and count the misses. Compute `LEAD` before dropping the open expiries, or a renewal made near the data date would vanish from view.

[[code-tabs]]

## Testing / Reflection

Test a recharge on day 3 and on day 4, an early recharge, a plan switch and a window closing exactly on the data date. **Time complexity:** with an index on `(sub_id, recharged_on)`, about `O(N log N)` for `N` recharges.

## Problem

**Count, per date and restaurant, the users who went through view, cart and pay in time order.**

## Understand The Problem

It is not enough that a user has all three events. A cart added before the first view does not move them forward, but a second cart added after the view does.

> **Note:** Comparing the first `view`, first `cart` and first `pay` is wrong: one early cart hides a good later one.

## Coming Up With The Solution

Say a user has cart 09:00, view 10:00, cart 10:05, pay 10:10. **Why this example?** The first cart is before the first view, yet the user finished the funnel. So anchor each step on the previous one: take the earliest view of the day, then the earliest cart **after it**, then look for any pay **after that cart**. Earliest is the right choice at each step, because it leaves the most room for the next one.

## Writing The Solution

Build one row per user, restaurant and date from the views. `LEFT JOIN` the carts that are later and on the same date, keep the minimum, then `LEFT JOIN` the pays the same way. `LEFT JOIN` keeps viewers who stop early, and `COUNT(cart_at)` skips their NULL.

[[code-tabs]]

## Testing / Reflection

Test a cart before the view, a pay in the same second as the cart, a guest, repeated taps and a funnel that crosses midnight. **Time complexity:** grouping plus indexed joins, about `O(N log N)` for `N` events.

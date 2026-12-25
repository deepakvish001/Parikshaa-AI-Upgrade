## Problem

**For every active rider, show today's delivered count and cash, with zeros for riders who delivered nothing.**

## Understand The Problem

`riders` decides who appears. `deliveries` only supplies numbers. So we start from `riders` and use a `LEFT JOIN`.

## Coming Up With The Solution

**The key idea: conditions on the optional table go in `ON`; conditions on the table we must keep go in `WHERE`.**

A small case: a rider delivered yesterday, but nothing today. **Why this example?** With the date in `ON`, yesterday's row simply does not match, and the rider stays with NULLs. With the date in `WHERE`, the joined row is thrown away and the rider vanishes. Adding `OR d.delivery_id IS NULL` does not help, because this rider did match a row.

The `is_active` test is the opposite case. In `ON` it would not remove anyone.

> **Note:** `COUNT(d.delivery_id)` skips the NULL row of an idle rider. `SUM` of no values is NULL, so wrap it in `COALESCE`.

## Writing The Solution

Join on rider, status and date, filter active riders, group by rider and sort. Count the id, not `cash_amount`, because a prepaid drop has no amount. The other tab uses one subquery per number.

[[code-tabs]]

## Testing / Reflection

In the sample, Ajay has 2 drops and 750 rupees. Babita has 1 drop and 200. Chetan has no rows at all, so he shows 0 and 0.

**Time complexity:** joining `R` riders with `D` deliveries through an index is about `O((R + D) log D)`, plus `O(R log R)` to sort.

> **Note:** Ask of every filter: should it remove riders, or only remove matches?

**Common mistakes:** date or status in `WHERE`, the active test in `ON`, and counting `cash_amount` as drops.

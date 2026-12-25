## Problem

**For each date, show the paid money of breakfast, lunch and snacks in columns, plus the total of the whole day.**

## Understand The Problem

One output row per date, so group by `sale_date`. Each column counts only some rows of that group.

> **Note:** `day_total` is not the sum of the three columns, because dinner money counts too.

A date must stay even if everything on it was cancelled.

## Coming Up With The Solution

Think of a date with one paid lunch of 80 and one cancelled lunch of 500. `SUM(CASE WHEN status = 'paid' AND slot = 'lunch' THEN amount END)` sees 80 on the first row and NULL on the second, so it says 80.

**Why this example?** It shows that the status test belongs inside the `CASE`. In `WHERE` it would delete the rows first, and a fully cancelled date would disappear with them.

A slot with no matching row gives a `SUM` of only NULLs, which is NULL. `COALESCE(..., 0)` turns it into 0.

> **Note:** `SUM` skips NULL amounts, but a group with nothing else still gives NULL.

## Writing The Solution

Three `CASE` columns test the slot; `day_total` tests only the status. Then sort by date. The second tab uses `IIF` and puts 0 in every branch, so no sum can be NULL.

[[code-tabs]]

## Testing / Reflection

Test a day with only cancelled orders, a day with only dinner, and a day where amounts are NULL.

**Time complexity:** one scan of `orders` and a sort by date, `O(n log n)`; an index on `sale_date` gives the rows already in order.

**Common mistakes:** the status test in `WHERE`, no `COALESCE`, and adding only the three columns.

**Put the condition inside the aggregate when the row must still count for the group.**

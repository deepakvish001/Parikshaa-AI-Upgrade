## Problem

**Total the units sold and returned inside each sale window, keeping sales that sold nothing.**

## Understand The Problem

There is no `sale_id` on an order line. A line matches a sale by 2 things: the same product, and a time inside the window. That is a **range join**.

- `ends_on` is a date, but `ordered_at` has a time. As text, `'2026-11-03 18:40:00'` is greater than `'2026-11-03'`, so `BETWEEN` loses the last day.
- A NULL `ends_on` means no upper limit.
- A line can have several returns.

## Coming Up With The Solution

Say a line of 5 units has 2 returns of 1 unit each. Joining `returns` directly makes 2 rows, and `SUM` counts 10 units sold.

**Why this example?** It is the smallest case where a second join silently doubles a total.

**Shrink `returns` to 1 row per line first, then join.**

So we build `line_returns` with `GROUP BY line_id`. After that, every join adds at most 1 row per line. We use `LEFT JOIN` from `sales`, so a quiet sale stays with 0 and 0.

> **Note:** Compare with the day after the end: `ordered_at < date(ends_on, '+1 day')` includes the whole last day.

Group by `sale_id`, not by product: one product can have several sales.

## Writing The Solution

The reference aggregates first. The second tab uses subqueries for the 2 totals.

[[code-tabs]]

## Testing / Reflection

Check a line at 23:59:59 on the last day, a line at 00:00:00 on the next day, and a sale with no lines.

> **Note:** The range condition belongs in `ON`. In `WHERE` it would throw away the quiet sales.

**Time complexity:** with an index on `order_lines(product_id, ordered_at)`, each sale scans only its own window. Grouping and sorting cost `O(n log n)`.

**Common mistakes:** `BETWEEN` against a plain date, joining raw returns, an inner join, and grouping by product.

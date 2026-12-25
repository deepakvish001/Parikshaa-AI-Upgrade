## Problem

**Report the items whose stock, received minus dispatched, is below the reorder level.**

## Understand The Problem

The item list drives the report: an item with no movement has stock 0 and can still be low. An uncounted quantity adds nothing.

> **Note:** Two one-to-many tables joined to the same parent multiply each other. This is called fan-out.

## Coming Up With The Solution

Take an item with 3 receipts of 10 and 3 dispatches of 8. **Why this example?** The true stock is 30 − 24 = 6. A direct double join makes 3 × 3 = 9 rows, so every receipt is added 3 times and every dispatch 3 times: 90 − 72 = 18. The item looks healthier than it is.

The cure is to shrink each side to one row per item **before** joining:

1. `received`: total per `sku` from `inward`.
2. `dispatched`: total per `sku` from `outward`.
3. `position`: `skus` with both totals and the stock.

After step 2 each join finds at most one match, so nothing can multiply.

## Writing The Solution

Use `LEFT JOIN` for both totals and `COALESCE` for the missing ones. Filter in the outer query, where `stock` already has a name.

[[code-tabs]]

## Testing / Reflection

Try an item with receipts only, one with dispatches only and one with neither. All three must be able to appear. Stock equal to the level is not low. **Time complexity:** the two groupings cost `O(N log N)` for `N` movements, and the joins are on unique keys, so they add little. Without the CTEs the same totals could be written as subqueries, but the named steps are easier to check one at a time.

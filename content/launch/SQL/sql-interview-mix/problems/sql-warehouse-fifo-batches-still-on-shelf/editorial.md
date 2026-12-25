## Problem

**Consume each product's batches oldest first by its total shipments and report what is left.**

## Understand The Problem

No loop over shipments is needed. FIFO only asks how many units have gone in total and where that number falls in the queue of batches.

> **Note:** Think of the batches laid end to end on a number line. Shipments erase that line from the left.

## Coming Up With The Solution

Take batches of 10, 20 and 15 with 25 shipped. **Why this example?** It has all three cases: emptied, partly used and untouched.

Running sums are 10, 30, 45. Running sum minus shipped is -15, 5, 20. A batch keeps that number, but never less than 0 and never more than its own `qty`: 0, 5, 15.

## Writing The Solution

Total `outward` per `sku` before joining, so the join cannot repeat batches. The window needs `batch_id` as a tie-break: without it, batches of one date share a running sum. In SQLite, two-argument `MAX` and `MIN` clamp a value.

Use a `LEFT JOIN` to the totals and `COALESCE` the missing total to 0, because a product that never shipped keeps everything. Finally drop the rows that are left with 0 units, which also removes batches that arrived empty.

[[code-tabs]]

## Testing / Reflection

Try no shipments, over-shipment, an empty batch and two batches on one date. **Time complexity:** a sort per product and one grouping, about `O(N log N)` for `N` rows.

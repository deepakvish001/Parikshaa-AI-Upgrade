## Problem

Collapse a noisy scan log into periods, each with a start and an end date.

## Understand The Problem

This is a slowly changing dimension of type 2. A period is an unbroken run of days with the same bin. Scans that change nothing must vanish, and a return to an old bin is a new period.

**Why this example?** It has a repeated scan, real moves and a product that never moved.

> **Note:** The order of the three steps matters. Removing repeats before settling each day gives different periods.

## Coming Up With The Solution

1. Keep the last row of every product and date.
2. Look back one row with `LAG`. Keep the first row of each product, and every row where `bin IS NOT prev_bin`. `IS NOT` is the NULL-safe "differs". The first row needs its own test, because `LAG` gives NULL there and a first bin of NULL would look unchanged.
3. Now only change points remain, so `LEAD` of the date is exactly where each period ends.

Using `LEAD` before step 2 would end a period at a scan that changed nothing.

## Writing The Solution

The first tab keeps the change points. The second finds runs with the difference of two row numbers; `PARTITION BY` puts NULL bins together, so it needs no special case.

[[code-tabs]]

## Testing / Reflection

Test A, B, A; a move undone on the same day; NULL at the start, in the middle and at the end; and a late entry.

**Time complexity:** a few sorts of `N` rows, `O(N log N)`.

> **Note:** `GROUP BY sku, bin` merges both visits to a bin into one and overlaps the periods.

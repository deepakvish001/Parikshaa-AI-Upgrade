## Problem

Turn a meter's running total into units used per visit. In the first sample, October's 1350 minus September's 1200 gives 150 units.

## Understand The Problem

Each listed row needs one value from another row: the last earlier reading of the **same meter**. A first reading has no such row, so its `units` stays NULL.

> **Note:** "Previous" depends on which rows exist. Remove the locked-house visits *before* looking back, or the visit after one subtracts NULL.

## Coming Up With The Solution

**Why this example?** Picture readings 500, locked, 640. The gap in the middle tells apart "the row just above" from "the last row that has a number".

1. `WHERE kwh IS NOT NULL` keeps real readings.
2. `PARTITION BY meter_no` stops one meter from borrowing another's number.
3. `ORDER BY read_on, reading_id` puts visits in time order. The entry number alone is not enough, since old sheets are sometimes typed late.
4. `LAG(kwh)` fetches the value one row back, and NULL at the start.

Subtracting NULL gives NULL, which is exactly the answer wanted for a first reading. Do not wrap it in `COALESCE(..., 0)`, which would bill the whole dial.

## Writing The Solution

The tabs show the window version and a correlated subquery that searches backwards for one earlier reading.

[[code-tabs]]

The final `ORDER BY` is still needed: ordering inside `OVER` does not promise the output order.

## Testing / Reflection

Check a locked house, two visits on one day, a late entry and a replaced meter (negative units).

**Time complexity:** sorting by meter and date is `O(N log N)`, followed by one pass. Without an index the subquery version can scan the table once per row, `O(N^2)`.

**Takeaway:** filter first, then look back within your own group.

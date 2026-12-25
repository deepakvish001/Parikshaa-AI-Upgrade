## Problem

**Replay the loading dock: fill a truck in arrival order, send it off when the next parcel does not fit.**

## Understand The Problem

Where truck 3 starts depends on where truck 2 started. Set-aside parcels can be removed before numbering, because they change nothing.

> **Note:** A running total cut into blocks of the capacity is not packing. The empty space in a truck that left is lost.

## Coming Up With The Solution

**Why this example?** 60, 50, 30 with capacity 100: truck 1 leaves 40 kg empty, and the 30 does not get to use it.

`SUM() OVER` cannot reset when a condition on its own result is met. So carry the state row by row: a recursive CTE that holds the truck number and its load. Each step either adds the parcel or starts again from its weight.

Another route recurses once per truck: with prefix totals, the next start is the first parcel whose total since this start exceeds the capacity.

## Writing The Solution

`queue` numbers loadable parcels with no gaps, so step `pos + 1` always finds the next one. `pack` walks them. The first and last ids come from the positions, not from `MIN(parcel_id)`.

[[code-tabs]]

The recursion ends because `pos` only grows.

## Testing / Reflection

Check an exact fill, a heavy parcel between two light ones, zero weights, equal arrival times and ids out of order.

**Time complexity:** one sort, then one recursive step per parcel, `O(n log n)`.

**When each decision depends on the previous one, carry the state in a recursive CTE.**

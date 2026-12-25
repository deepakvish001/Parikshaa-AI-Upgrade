## Problem

**Find done operations that took longer than the average of their own type.**

## Understand The Problem

The limit is not one number for the whole table. It changes with `op_type`.

> **Note:** Inside a correlated subquery, give the inner table its own alias. `p.op_type = o.op_type` reads as: rows like the one I am looking at.

## Coming Up With The Solution

1. Cataracts near 25 minutes and Bypasses near 270. **Why this example?** One common average marks every Bypass as long.
2. An operation abandoned after 10 minutes. **Why this example?** It must not lower the typical time.
3. A done operation with no time written. **Why this example?** `AVG` skips NULL, but `COALESCE(minutes, 0)` would not.

The outer `WHERE` keeps only done operations. The subquery needs the same status test on its own, because outer filters do not reach inside it.

## Writing The Solution

The first query is correlated. The second groups once per type and joins.

[[code-tabs]]

## Testing / Reflection

In the sample, Hernia is (60 + 90) / 2 = 75 and Cataract is (66 + 84) / 2 = 75. Extra time is 15 for operation 2 and 9 for operation 4.

The time complexity of the correlated form is up to `O(n²)` for `n` rows without an index, and about `O(n·g)` with one, where `g` is the size of a type. The grouped form scans once, groups and sorts: `O(n log n)`.

**Common mistakes:** an uncorrelated average; no status filter inside; treating a missing time as 0.

**Follow-up:** to find surgeons who run long often, group this result by `surgeon` and count the rows.

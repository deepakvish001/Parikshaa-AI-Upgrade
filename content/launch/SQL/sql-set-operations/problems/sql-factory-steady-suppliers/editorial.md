## Problem

**List the suppliers who delivered accepted material in January, February and March 2028.**

## Understand The Problem

- "Each of the 3 months" is an AND over months, not an OR.
- One supplier can have many deliveries in a month.
- Only `accepted_qty > 0` counts. NULL fails that test by itself.

> **Note:** `WHERE month IN (1, 2, 3)` means any of the months. It cannot say all of them.

## Coming Up With The Solution

**Why this example?** A supplier with 3 January deliveries has 3 rows but only 1 month. Counting rows would wrongly give the badge.

Think in lists: who delivered in January, who in February, who in March. **The answer is the ids present in all 3 lists, and that is `INTERSECT`.** It also removes repeats on its own.

Intersect `supplier_id`, never `name`: two suppliers can share a name.

## Writing The Solution

Each list is a `SELECT` with a date range from the first day of the month to before the first day of the next. That handles 29 February without counting days. The names come from `suppliers` with `IN`. The second tab counts distinct months instead.

[[code-tabs]]

## Testing / Reflection

In the first sample, the lists are {1, 2, 3, 4}, {1, 4} and {1, 2, 3, 4}. Their common ids are 1 and 4.

**Time complexity:** 3 scans of `deliveries`, about `O(n log n)` to build and compare the sorted lists, plus the final sort. An index on `delivered_on` would shorten each scan.

> **Note:** Half-open date ranges (`>=` start, `<` next start) never need you to remember how long a month is.

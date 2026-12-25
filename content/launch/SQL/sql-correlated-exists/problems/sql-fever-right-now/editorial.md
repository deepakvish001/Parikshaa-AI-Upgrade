## Problem

**List admitted patients whose newest temperature is a fever.**

## Understand The Problem

Two choices happen in order. First choose the latest temperature of each patient. Then test whether it is a fever.

> **Note:** A filter placed inside the subquery changes **which row is chosen**. A filter outside only tests the chosen row.

## Coming Up With The Solution

1. A fever at night, normal now. **Why this example?** `temp_c >= 38.0` inside the subquery would still find the old fever.
2. The last row has no temperature. **Why this example?** It must be skipped, so `IS NOT NULL` belongs inside.
3. An old reading typed in late. **Why this example?** The largest id is not the latest time.

The subquery mentions `a.admission_id`, so it runs again for each patient. That is a correlated subquery. `ORDER BY` on 2 keys with `LIMIT 1` returns exactly 1 row id.

## Writing The Solution

The first query uses the correlated subquery. The second numbers the rows with `ROW_NUMBER`.

[[code-tabs]]

## Testing / Reflection

In the sample, Asha's subquery returns reading 2 (38.6) and Dolly's returns reading 6 (38.0). Both pass `>=`.

The time complexity with an index on `(admission_id, taken_at)` is about `O(R log R)` to join `R` readings and run the lookups, plus the final sort. Without an index each lookup scans the readings.

**Common mistakes:** `MAX(taken_at)` over the whole table; the fever test inside the subquery; forgetting NULL temperatures.

**Follow-up:** to list patients whose fever is rising, fetch the reading before the latest one as well and compare the two values.

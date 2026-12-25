## Problem

**Show every ward with its number of beds, occupied beds and free beds.**

## Understand The Problem

The data is a chain: a ward has beds, a bed has stays. A ward may have no bed, and a bed may have no current patient. Both must still be counted correctly.

> **Note:** After a `LEFT JOIN`, the next join that depends on the optional table must be a `LEFT JOIN` too, or the NULL rows are lost.

## Coming Up With The Solution

1. A bed never used. **Why this example?** It is a bed, so it counts in `total_beds` and is free.
2. A bed with 2 old stays and 1 open stay. **Why this example?** Joining all stays would make 3 rows for 1 bed.
3. A bed with only old stays. **Why this example?** It is free, but a test in `WHERE` would delete it.
4. A ward with no bed. **Why this example?** It must show 0, not 1.

Join only open stays, in `ON`. A bed then matches at most 1 row, so `COUNT(b.bed_id)` is the number of beds and `COUNT(s.stay_id)` is the number occupied.

## Writing The Solution

The second query first marks the busy beds, then totals per ward and attaches the totals to all wards.

[[code-tabs]]

## Testing / Reflection

In the sample, the Cardiac ward gives 3 rows, one per bed. Only bed 1 has a stay id, so it shows 3, 1, 2. Children gives 2 rows with 2 stay ids, so 0 are free.

The time complexity is one pass over beds and stays with index lookups, then grouping and a sort, about `O((W + B + S) log(B + S))`.

**Common mistakes:** the open-stay test in `WHERE`; `COUNT(*)`; joining the whole history and multiplying beds.

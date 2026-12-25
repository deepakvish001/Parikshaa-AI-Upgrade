## Problem

**For each shelf, count the copies and the different titles.**

## Understand The Problem

The words "for each shelf" mean `GROUP BY shelf`: rows with the same shelf are folded into one result row, and the counts work inside that group.

> **Note:** `GROUP BY` treats all NULL values as one group. If you do not remove them, you get a row with no shelf.

## Coming Up With The Solution

Take shelf M1 with two copies of one workbook and one atlas, plus one copy with no shelf.

**Why this example?** It separates copies from titles and also tries to sneak in a NULL group.

M1 has 3 copies but only 2 titles. `COUNT(*)` gives the 3, and `COUNT(DISTINCT title)` gives the 2. The unshelved copy must go before grouping, so it is a job for `WHERE`.

## Writing The Solution

Read the query in the order it runs: `FROM` the table, `WHERE` removes NULL shelves, `GROUP BY` builds the groups, `SELECT` counts each one, and `ORDER BY` sorts the result. The second tab removes the NULL group after grouping with `HAVING`; it works, but filtering early means less work.

[[code-tabs]]

## Testing / Reflection

On the sample the result is A1 with 3, B2 with 2 and C1 with 1. With nothing shelved, there are no groups, so no rows at all.

**Time complexity:** one scan, then a sort by shelf to form the groups, `O(n log n)`. An index on `shelf` would give the rows already in order.

**Common mistakes:** leaving the NULL group in; `COUNT(title)` without `DISTINCT`; relying on `GROUP BY` to sort instead of writing `ORDER BY`.

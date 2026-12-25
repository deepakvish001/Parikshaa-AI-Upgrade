## Problem

**From rows that say "this many students pressed this many stars", find the average rating per student.**

## Understand The Problem

A row is not one vote. It stands for `votes` students, so it needs that much weight.

> **Note:** `AVG(stars)` averages the rows. It treats a button pressed once like a button pressed ninety times.

## Coming Up With The Solution

Say 9 students pressed 1 star and 1 student pressed 5 stars.

**Why this example?** The votes are very uneven, so the two kinds of average split far apart.

The plain average of the rows is 3. But the stars given are 9 + 5 = 14 by 10 students, which is 1.4. So the rule is: sum of `stars * votes` divided by sum of `votes`.

A row with NULL `stars` is a problem. Its product is NULL and is skipped by `SUM`, but its `votes` would still be added below the line. Remove such rows first with `WHERE stars IS NOT NULL`.

## Writing The Solution

Multiply by 1.0 so the division keeps decimals. `SUM` of no rows is NULL, so `COALESCE` gives 0 for the count. In SQLite, dividing by zero gives NULL, which is what the task wants; the second tab says so openly with `NULLIF`.

[[code-tabs]]

## Testing / Reflection

The first sample gives 36 stars from 9 students: 4.0. An empty table gives 0 and NULL, and so does a table where every button was lost or every count is zero.

**Time complexity:** one scan, `O(n)`, with constant extra space and no sorting.

**Common mistakes:** plain `AVG`; counting votes of unknown stars; integer division; returning NULL where 0 is asked.

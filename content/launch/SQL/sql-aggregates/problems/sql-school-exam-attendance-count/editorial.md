## Problem

**Count how many students are on the sheet, how many wrote the exam and how many were absent.**

In the sample there are five students, three with marks and two without, so the answer is 5, 3, 2.

## Understand The Problem

An aggregate function reads many rows and gives one value. Without grouping, the whole table becomes a single row.

> **Note:** `COUNT(*)` counts rows. `COUNT(marks)` counts only the rows where `marks` is not NULL.

A score of 0 is a real value, so that student appeared. Only NULL means absent. Names can repeat, so count rows, not names.

## Coming Up With The Solution

Take three students with marks 0, 50 and NULL.

**Why this example?** It separates zero from missing. Three are enrolled, two appeared and one was absent.

`COUNT(*)` gives 3. `COUNT(marks)` gives 2, because it skips the NULL but keeps the 0. The difference, 1, is the absent count. Nothing else is needed: no `WHERE`, since a filter would remove rows that `enrolled` still has to count.

## Writing The Solution

The first tab subtracts the two counts. The second adds up the test `marks IS NULL`, which is 1 for an absent student and 0 otherwise. `SUM` over no rows is NULL, so it is wrapped in `COALESCE`.

[[code-tabs]]

## Testing / Reflection

On an empty sheet, `COUNT` gives 0, not NULL, so the first query needs no extra care. If everyone is absent, `appeared` is 0.

**Time complexity:** one scan of `n` rows, `O(n)`.

**Common mistakes:** using `COUNT(*)` for `appeared`; treating 0 as absent; adding `DISTINCT` to names or marks.

**Choose what COUNT looks at, and it answers the question you mean.**

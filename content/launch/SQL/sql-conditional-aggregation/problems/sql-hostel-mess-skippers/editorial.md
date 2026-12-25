## Problem

**Find students who skipped at least 3 meals in November 2026, and skipped more often than they ate.**

## Understand The Problem

One row per student, so group by `roll_no`. The date is a fact about a single row, so it goes in `WHERE`. The two tests are about the whole group, so they go in `HAVING`.

> **Note:** `'leave'` and NULL are not skips. "Did not eat" and "skipped" are different things.

## Coming Up With The Solution

A student with 3 skipped and 3 eaten meals has enough skips, but not more skips than meals eaten, so is left out.

**Why this example?** It separates `>` from `>=`.

To count one kind of row inside a group, add 1 for it and 0 for the rest: `SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END)`. A second one counts `'ate'`. Now compare the two in `HAVING`.

> **Note:** `WHERE status = 'skipped'` would throw away the eaten rows, and the comparison would have nothing to compare with.

## Writing The Solution

Filter the month with a full date range, so another year cannot enter. The second tab uses `COUNT` on a `CASE` without `ELSE`, which counts only matching rows.

[[code-tabs]]

## Testing / Reflection

Try the first and last day of November, a November of another year, and a student who is always on leave.

**Time complexity:** one scan of `mess_log` and a sort to group, `O(n log n)`; an index on `meal_date` narrows the scan to the month.

**Common mistakes:** counting every row that is not `'ate'`, using `>=` for "more than", and testing only the month number.

**Row tests go in `WHERE`; tests on counts go in `HAVING`.**

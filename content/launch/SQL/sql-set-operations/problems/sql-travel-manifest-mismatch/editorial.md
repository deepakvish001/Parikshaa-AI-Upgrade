## Problem

Report the entries that exist in exactly one of two lists, with the name of the list.

## Understand The Problem

An entry is the whole pair `booking_ref` and `seat`. Repeats are noise, and an unassigned seat must match an unassigned seat. A changed seat shows up as two rows, one from each list.

## Coming Up With The Solution

`EXCEPT` is made for this. It compares whole rows, treats NULL as equal to NULL and returns each row once. But it works in one direction only: agency minus airline. So we run it twice with the tables swapped.

We stack the two results with `UNION ALL`. They cannot overlap, because their labels differ, so there is nothing to deduplicate.

Set operators are evaluated from left to right. That is why each `EXCEPT` sits in its own subquery.

**Why this example?** MN330 is only ours and PQ410 is only theirs, so both directions give a row.

> **Note:** A join with `=` on `seat` is never true for two NULLs. In SQLite you would need `IS`.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Test a changed seat, a NULL seat on one side and on both, a repeated row and an empty list.

**Time complexity:** `EXCEPT` sorts or builds a temporary index over the rows, so each difference costs about O(n log n). The final sort costs O(k log k) for k differences.

**To compare two lists, subtract both ways.**

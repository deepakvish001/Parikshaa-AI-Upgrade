## Problem

**Turn one row per test into one row per student, with a column each for Maths, Science and English, and count the missing ones.**

## Understand The Problem

The output has one row per `roll_no`, so that is the group. A subject column must look at only its own rows.

> **Note:** "No mark" and "0 marks" are different. The first must stay NULL.

Retests mean a subject can repeat, and the best score counts.

## Coming Up With The Solution

Take Bharat: Maths 54, English 0, no Science. `CASE WHEN subject = 'Science' THEN score END` has no `ELSE`, so it gives NULL on every other row. `MAX` ignores NULL, and if nothing is left the answer is NULL. That is exactly the missing mark.

**Why this example?** It has a subject with no row and a real 0 side by side.

`MAX` also picks the best retest. `SUM` would add the attempts together.

For `missing`, `x IS NULL` is 1 or 0 in SQLite, so add three of them.

> **Note:** Filtering subjects in `WHERE` would delete a student who only has Hindi.

## Writing The Solution

Group by `roll_no` and the name (two students can share a name), then sort by roll. The second tab uses `FILTER` and counts the distinct subjects that have a score.

[[code-tabs]]

## Testing / Reflection

Check a student with only absent rows (three NULLs, `missing` 3), a retest, and two students with one name.

**Time complexity:** one scan of `marks`, then grouping by sorting, `O(n log n)` without an index; an index on `(roll_no, student_name)` can avoid the sort.

**Common mistakes:** `SUM` for the cell, filtering in `WHERE`, and counting rows instead of scores for `missing`.

**Rows become columns with one `CASE` inside one aggregate per column.**

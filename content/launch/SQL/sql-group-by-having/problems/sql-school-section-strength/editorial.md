## Problem

**Count the students of every section of every class, sorted by class and section.**

In the first sample, class 9 has two students in A and one in B, so we print two rows for class 9.

## Understand The Problem

A section letter alone does not name a group: every class has its own A. The group is the **pair** (class, section).

> **Note:** `section` can be NULL. `GROUP BY` puts all NULLs of a class into one group, which is what the office wants.

## Coming Up With The Solution

Take three students: 9 A, 9 A and 10 A. **Why this example?** Grouping by section says one group of 3, but the right answer is 9 A with 2 and 10 A with 1.

So we group by both columns. To count students we use `COUNT(*)`, which counts rows. `COUNT(section)` would skip NULLs and report 0 for the students without a section.

## Writing The Solution

`GROUP BY class, section` makes one group for each pair. Every column in `SELECT` is either grouped or an aggregate. The `ORDER BY` fixes the order, and SQLite puts NULL first when ascending.

[[code-tabs]]

## Testing / Reflection

On the sample, the pairs are (9, A), (9, B), (10, C) and (10, D) with counts 2, 1, 2 and 1.

**Time complexity:** one scan of `students` and a sort for grouping, so `O(n log n)`. An index on `(class, section)` removes the sort.

**Common mistakes:** grouping by one column only, `COUNT(section)`, and counting distinct names when two students share a name.

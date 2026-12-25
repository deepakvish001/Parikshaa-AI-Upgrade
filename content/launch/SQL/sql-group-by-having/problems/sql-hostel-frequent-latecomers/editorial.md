## Problem

**List students who entered after 10 pm three times or more.**

In the first sample, Nisha was late on four dates and is listed. Tanvi was late twice and is not.

## Understand The Problem

Two filters, on two different things. "Late" is a fact about **one entry**. "3 or more" is a fact about **one student's group**.

> **Note:** Group by `roll_no`. Names repeat, and two girls called Priya with two late entries each must not become one Priya with four.

## Coming Up With The Solution

Take a student with entries at 22:00, 22:01 and 23:00. **Why this example?** Only two of them are late, so she is not listed.

`WHERE` removes on-time rows before grouping. `HAVING` removes small groups after grouping.

## Writing The Solution

Write the clauses in this order: `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. `'HH:MM'` text compares correctly with `>`. We also group by `student_name` so that it can be selected.

[[code-tabs]]

## Testing / Reflection

On the sample, the late rows are four for roll 14 and two for roll 9. `HAVING` keeps only roll 14.

**Time complexity:** one scan and a sort for grouping, `O(n log n)`. The `UNIQUE (roll_no, entry_date)` index already keeps rows in roll order.

**Common mistakes:** `COUNT(*)` inside `WHERE` (an error), `> 3` instead of `>= 3`, counting 22:00 as late, and grouping by name.

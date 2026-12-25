## Problem

**Show each entry's student with the sum of the three scores.**

In the first sample `Anu` scored 5, 3 and 2, so the total is 10.

## Understand The Problem

The three scores sit side by side in one row. So we add across the row, not down the table. A negative `relay` score is a penalty and lowers the total. Every entry gives its own row.

> **Note:** `+` adds columns inside one row. `SUM` is a different tool that adds many rows into one; we do not need it here.

## Coming Up With The Solution

Do one row by hand: take the three numbers and add them. Then write the same sum with column names, and SQL repeats it for every row.

**Why this example?** Take `Dev` with 5, 3 and a relay of -2. The total is 6, not 8. It shows that a penalty must be added as it is.

## Writing The Solution

Select `student`, then `sprint + jump + relay AS total_points`. The name after `AS` labels the new column. The second tab adds in two steps with a query inside a query, which comes much later in the course.

[[code-tabs]]

## Testing / Reflection

An entry with all zeros gives 0. Two students named `Kiran` with equal totals both stay.

**Time complexity:** one scan of `results`, `O(n)` for `n` entries. No sorting, and an index would not help because every row is read.

**Remember:** across a row, use `+`; then name the result.

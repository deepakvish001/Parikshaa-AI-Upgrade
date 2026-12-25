## Problem

**Show the number of orders and the sales of every month.**

In the first sample, July has three orders worth 115 rupees and August has two worth 145 rupees.

## Understand The Problem

There is no month column, so we make one from the date.

> **Note:** The year is part of the month here. January 2026 and January 2027 are different rows, so keep the first 7 characters, not only characters 6 and 7.

## Coming Up With The Solution

Take the dates `'2026-01-10'` and `'2027-01-12'`. **Why this example?** Grouping by `'01'` joins them; grouping by `'2026-01'` and `'2027-01'` keeps them apart.

`GROUP BY` accepts an expression, not only a column. All rows with the same value of `substr(ordered_on, 1, 7)` form one group.

## Writing The Solution

`COUNT(*)` counts every order, billed or not. `SUM(amount)` skips NULLs, but a month with only NULLs sums to NULL, so wrap it in `COALESCE(..., 0)`. ISO text sorts in date order.

[[code-tabs]]

## Testing / Reflection

On the sample, `'2026-07'` collects 60, 30 and 25, which is 3 orders and 115. `'2026-08'` collects 45 and 100.

**Time complexity:** one scan plus a sort on the computed month, `O(n log n)`. A plain index on `ordered_on` does not remove the grouping work on the expression by itself.

**Common mistakes:** grouping by the month number, `COUNT(amount)`, and forgetting `COALESCE`.

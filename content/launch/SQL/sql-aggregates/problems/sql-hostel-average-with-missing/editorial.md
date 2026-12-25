## Problem

**Count the rooms, count the unread meters, and average the units of the rooms that were read.**

## Understand The Problem

There are two kinds of "nothing" here. A 0 is a reading: the room used no power. A NULL means nobody knows what the room used.

> **Note:** NULL is not zero. Every aggregate on a column, such as `AVG(units)`, simply skips the NULL values.

## Coming Up With The Solution

Take three rooms with units 60, 0 and NULL.

**Why this example?** It holds a normal value, a real zero and a missing value, so every wrong idea gives itself away.

The rooms read are two, so the average is (60 + 0) / 2 = 30. If NULL becomes 0, you divide by 3 and get 20. If you filter with `units > 0`, you get 60. Only 30 is right.

For the counts, `COUNT(*)` counts rows, while `COUNT(units)` counts rows that have a value. Their difference is the number of unread meters.

## Writing The Solution

No `WHERE` is needed, because the aggregates already handle NULL. The second tab does the average by hand: note the `* 1.0`, without which SQLite divides two integers and drops the decimals.

[[code-tabs]]

## Testing / Reflection

On the sample, `COUNT(*)` and `COUNT(units)` are both 4, so `not_read` is 0, and the average is 45.0. On an empty table the query still returns one row: 0, 0 and NULL.

**Time complexity:** one scan of the table, `O(n)`, with constant extra space. No sorting is done.

**Common mistakes:** wrapping `units` in `COALESCE(units, 0)`; integer division; removing zeros with `WHERE`.

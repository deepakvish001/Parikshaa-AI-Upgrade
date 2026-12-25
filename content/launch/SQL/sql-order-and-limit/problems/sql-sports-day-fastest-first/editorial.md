## Problem

**Show every run with the fastest one on top.**

In the first sample, Anu (1285) comes first, then Bhavna (1310), then Chetan (1420), even though Chetan's row was stored first.

## Understand The Problem

We keep all rows and two columns. Only the order changes. A fast runner needs less time, so fastest first means smallest number first. The times are all different, so there is exactly one right order.

> **Note:** Without `ORDER BY`, a database promises no order at all. Rows may look sorted today and not tomorrow.

## Coming Up With The Solution

**Why this example?** Chetan is stored first but must be printed last. So we cannot just read the table; we have to ask for a sort. The sort key is the column that measures speed, `time_cs`. The lane and the name have nothing to do with it.

## Writing The Solution

Select the two columns, then add `ORDER BY time_cs`. Ascending, from small to large, is what you get when you write nothing; `ASC` says the same thing. The second query shows another way: sort the negated time downwards.

[[code-tabs]]

## Testing / Reflection

Dry run: the times 1420, 1285 and 1310 become 1285, 1310, 1420. Try times such as 985 and 10020 too: since the column is a number, 985 comes first.

**Time complexity:** reading `n` rows and sorting them takes `O(n log n)`. An index on `time_cs` (the `unique` rule already makes one) can give the order without a separate sort.

**Common mistakes:** sorting by name or lane; adding `DESC`, which puts the slowest first; adding `LIMIT`, which drops runners.

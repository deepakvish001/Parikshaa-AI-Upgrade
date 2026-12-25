## Problem

**Give the number of bills on 31 December 2026 and the money they brought in.**

In the sample three bills carry that date: 80, 45 + 5 and 120 + 10. The answer is 3 and 260.

## Understand The Problem

`WHERE` picks the day first, and the aggregates then work only on those rows.

> **Note:** NULL plus a number is NULL. `SUM` skips NULL values, and if it has no value at all to add, it returns NULL, not 0.

So there are two different holes to fill: a bill without a fee, and a day without bills.

## Coming Up With The Solution

Take one bill of 80 with a NULL fee.

**Why this example?** Adding directly gives `80 + NULL`, which is NULL, and the food money silently vanishes from the total.

`COALESCE(packing_fee, 0)` turns the missing fee into 0, so the bill is worth 80. Now take a day with no bills. `COUNT(*)` already says 0, but `SUM` says NULL, so a second `COALESCE` goes around the whole sum.

## Writing The Solution

The first tab adds food and fee bill by bill. The second sums the two columns separately. There each `SUM` needs its own `COALESCE`, because on a day with no parcels the fee sum is NULL even though bills exist.

[[code-tabs]]

## Testing / Reflection

Try a day with no parcels at all, and a table that has bills only on other days. Also check that 1 January is not counted.

**Time complexity:** one scan of `n` rows, `O(n)`; an index on `sold_on` would read only that day.

**Common mistakes:** no outer `COALESCE`; adding two sums and protecting only the result; using `>=` for a single day.

**Ask what happens with one missing value, and with no rows at all.**

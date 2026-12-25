## Problem

**Show the listed products that cost more than the average listed product.**

## Understand The Problem

The number to compare with is not stored anywhere. We have to compute it from the same table, then use it in the filter.

- The average uses listed products only.
- `AVG` skips NULL prices, which is what we want.
- A price of 0 is a real price and counts.
- A price equal to the average is not enough.

## Coming Up With The Solution

`WHERE price > AVG(price)` is an error: `WHERE` looks at 1 row at a time, and `AVG` needs many rows. So we put the average in its own query, inside brackets. It returns 1 value, called a **scalar subquery**.

Take listed prices 100, 200, 500 and 600. The average is 350, so 600 and 500 pass.

**Why this example?** It shows the 2 steps: first 1 number, then a normal filter.

**The subquery needs its own `WHERE`: the outer filter does not reach inside it.**

> **Note:** This subquery does not depend on the outer row, so it can be worked out once.

## Writing The Solution

The reference compares with a scalar subquery. The second tab builds the average in a CTE and joins it to every row.

[[code-tabs]]

## Testing / Reflection

Test a removed product with a huge price, an unpriced product, and a price exactly equal to the average.

> **Note:** `COALESCE(price, 0)` inside `AVG` would count unpriced products as free and pull the average down.

**Time complexity:** 1 scan for the average, 1 scan for the filter and a sort of the result, so `O(n log n)`.

**Common mistakes:** forgetting `listed = 1` inside the subquery, using `>=`, and turning NULL into 0.

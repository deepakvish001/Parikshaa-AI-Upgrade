## Problem

**For every city, list the restaurants at the second-highest delivered total, and show cities that have none with NULLs.**

## Understand The Problem

Four rules hide in one sentence: only delivered money counts, restaurants are ranked inside their city, ties share a position, and no city may disappear.

> **Note:** "Second-highest" nearly always means the second distinct value. Say this out loud in an interview before writing SQL.

## Coming Up With The Solution

Take a city with totals 900, 900, 700 and 500. **Why this example?** `RANK` gives 1, 1, 3, 4, so position 2 does not exist. `DENSE_RANK` gives 1, 1, 2, 3, so 700 is found. `ROW_NUMBER` would wrongly call one of the 900s second.

The plan:

1. Total the delivered orders per restaurant.
2. `DENSE_RANK` the totals within each city.
3. Start from the distinct cities and `LEFT JOIN` the rows ranked 2.

## Writing The Solution

The condition on position 2 sits in the `ON` clause. In `WHERE` it would remove the NULL rows again.

A second approach needs no window: take the maximum per city, then the largest total strictly below it. It is fine for second place, but it gets long for the fifth, while the ranking only changes one number.

[[code-tabs]]

## Testing / Reflection

Try a city with one restaurant, a city where all totals tie, a city whose only orders were cancelled, and empty tables. Each of the first three gives one NULL row; empty tables give nothing. **Time complexity:** a join, a grouping and a sort for the window, about `O(N log N)` for `N` orders.

## Problem

**List the floors with the most crowded washrooms first.**

## Understand The Problem

The sort value is not stored. It is `residents` divided by `washrooms`. SQL lets us write that calculation straight inside `ORDER BY`, even when we do not select it.

> **Note:** In SQLite, an integer divided by an integer is an integer: `9 / 2` is 4, not 4.5.

Ties are broken by `block` and then `floor_no`, which together name one floor, so the order is total.

## Coming Up With The Solution

Compare a floor with 9 residents and 2 washrooms with a floor with 8 residents and 2 washrooms. **Why this example?** The true values are 4.5 and 4, but integer division calls both 4, and the block name would then decide wrongly.

Multiplying by `1.0` turns the first number into a decimal, so the division keeps the fraction.

Sorting by `residents` alone fails too: 40 students with 8 washrooms are less crowded than 12 students with 1.

A floor with no residents gets the value 0 and goes to the end. There is no division by zero, since every floor has a washroom.

## Writing The Solution

Use one expression as the first sort key, descending, followed by the two tie-break columns.

[[code-tabs]]

## Testing / Reflection

On the sample the values are 15, 10, 8, 8 and 6, and the tie goes to floor 2 before floor 3.

**Time complexity:** the database computes the value for each of the `n` rows and sorts them in `O(n log n)`. An ordinary column index does not help to sort by this expression.

**Common mistakes:** integer division, sorting by residents only, or putting `floor_no` before `block`.

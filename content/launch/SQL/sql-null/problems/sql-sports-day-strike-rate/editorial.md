## Problem

**Give each batter's runs per 100 balls, and NULL where there are no balls to divide by.**

In the sample, Aarav has 200.0, Bhavna 100.0, and Chirag, run out without facing, gets NULL.

## Understand The Problem

`NULLIF(a, b)` returns NULL when the two values are equal, otherwise `a`. So `NULLIF(balls, 0)` means "balls, but treat zero as unknown". Division by NULL gives NULL, which is the answer we want.

> **Note:** SQLite already returns NULL for a division by zero, but many other databases stop with an error. `NULLIF` says what you mean and works in both.

## Coming Up With The Solution

Take 30 runs from 20 balls, 0 runs from 7 balls, and 0 from 0.

**Why this example?** The first needs real division, the second must stay 0.0, and only the third is NULL.

With integers, `30 / 20` is 1. Write `100.0`, and multiply before you divide, so the decimals survive. A NULL in `balls` passes through by itself.

## Writing The Solution

Put `NULLIF` around the denominator only, wrap the division in `ROUND(..., 2)`, and sort by `player_id`. Do not filter anyone out: a batter without a rate still belongs on the sheet.

The second tab starts from `100.0`, which is the same idea in another order.

[[code-tabs]]

## Testing / Reflection

Check 2 runs from 3 balls: the answer is 66.67. Check that a duck shows 0.0 while a batter with no balls shows NULL. An empty table gives no rows.

**Time complexity:** one pass over the rows, `O(n)`, and primary key order needs no extra sort.

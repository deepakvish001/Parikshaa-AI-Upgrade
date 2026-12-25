## Problem

**Build the cohort retention triangle, including its zero cells but not the future.**

## Understand The Problem

A zero cell has no payment behind it, so grouping the payments can never produce it. A future month also has no payment, but it must stay out. The shape of the triangle has to be generated on purpose.

> **Note:** A failed attempt does not place a user in a cohort and does not extend the calendar.

## Coming Up With The Solution

Say the January cohort pays in January and April, and the latest payment in the table is in May. **Why this example?** It separates the three kinds of empty cell: February and March are real zeros inside the triangle, May is a zero at its edge, and June is the future. So January needs exactly 5 rows.

The steps:

1. One row per user and active month, with the month written as `year * 12 + month`.
2. The smallest of those is the cohort.
3. For each cohort, generate offsets from 0 until the global last month.
4. LEFT JOIN the counts and fill with 0.

## Writing The Solution

The whole-number month makes differences across years a plain subtraction. `DISTINCT` in step 1 means two payments in one month count once.

[[code-tabs]]

The second approach crosses each user with the months from their first one and counts who actually paid.

## Testing / Reflection

Check a month with no payments at all, a cohort that never returns, a December to January step and a first attempt that failed. **Time complexity:** `O(N log N)` to group `N` payments, plus the triangle, which is at most cohorts times months.

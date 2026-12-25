## Problem

**List the months in which a user spent more than in their own average month.**

## Understand The Problem

The unit is a month, not a payment. Each user is compared only with themself, and a month with no successful payment does not exist for this average.

> **Note:** "Average monthly spend" is an average of monthly sums. `AVG(amount)` on the payments answers a different question: how big is one payment.

## Coming Up With The Solution

A user pays 200, then 500, then 200, then 700, one payment in each of 4 months. **Why this example?** The average month is 400 and only 500 and 700 are above it. Now imagine the 700 split into 7 payments of 100. The months stay the same, so the answer must stay the same, but an average over payments would drop.

That gives the plan. Build `monthly` with one row per user and month. It is then used **twice**:

1. as the input of `usual`, which averages the months of each user;
2. as the list of months we filter and print.

Without a CTE we would write the same grouping in two subqueries, and a fix in one is easy to forget in the other.

## Writing The Solution

Group by user and `'%Y-%m'`, so January 2025 and January 2026 stay apart. Then join on `user_id` and compare with `>`.

[[code-tabs]]

## Testing / Reflection

A user with one month has an average equal to that month, so nothing is listed. A user who spends the same every month also gets no rows. A payment at 23:59:59 on 31 January belongs to January. **Time complexity:** grouping `N` payments costs `O(N log N)`; the later steps work on far fewer rows.

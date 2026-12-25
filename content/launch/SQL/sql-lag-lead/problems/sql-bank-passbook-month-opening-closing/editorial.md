## Problem

**For each account and month, find the balance before its first transaction and after its last.**

## Understand The Problem

Two details matter. `balance` is the value **after** a transaction, so the opening is `balance - amount` of the first row. And time order is `made_on`, then `made_at`; `txn_id` only records when the ATM uploaded.

> **Note:** Before using `FIRST_VALUE` or `LAST_VALUE`, check that your `ORDER BY` leaves no ties. A tie makes "last" a matter of luck.

## Coming Up With The Solution

1. Two transactions on one day, uploaded in reverse. **Why this example?** It breaks date-only and `txn_id` ordering.
2. March 2025 and March 2026 in one account. **Why this example?** The month key must carry the year, so we use `substr(made_on, 1, 7)`.

Partition by account and month, order by date and time. The opening is `FIRST_VALUE(balance - amount)`. The closing is `LAST_VALUE(balance)`, but **the default frame stops at the current row**, so we stretch it to `UNBOUNDED FOLLOWING`. Every row of a month then holds the same pair, and `DISTINCT` keeps one.

## Writing The Solution

One named window serves both columns. The second tab numbers each month from both ends and keeps the rows numbered 1.

[[code-tabs]]

## Testing / Reflection

In the first sample, March runs 1000 → 1500 → 700 → 2000, so it opens at 1000 and closes at 2000. April opens at 2000 and ends at 2400, matching March's close.

**Time complexity:** sorting by account, month and time is `O(N log N)`; `DISTINCT` adds at most one more sort.

**Common mistakes:** the default frame; no time in the order; using the first `balance` as the opening; dropping the year.

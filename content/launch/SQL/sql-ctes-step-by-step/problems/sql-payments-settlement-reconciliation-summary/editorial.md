## Problem

Check every merchant day: did the payout equal sales minus refunds? Report matched and mismatched days.

## Understand The Problem

3 tables describe the same days from different sides, and any of them can be silent on a day. Sales can be unpaid, and money can be paid for a day with no sales.

**Why this example?** It has a failed sale, a refund and 1 short payment.

> **Note:** Never join the raw rows of 2 sides. A day with 2 sales and 2 payouts gives 4 joined rows and doubles the sums.

## Coming Up With The Solution

1. `ledger`: stack the 3 sources with the same columns. Sales add to `expected`, refunds subtract from it on their `refund_date`, payouts fill `settled`.
2. `merchant_days`: `GROUP BY` merchant and day. A day found in only 1 source still appears.
3. Read `merchant_days` twice, once for each status.

Use `UNION ALL`. Plain `UNION` would merge 2 equal sales of the same day into 1.

`COUNT(*)` with no `GROUP BY` returns 1 row even when nothing matches, so both statuses always show. `SUM` of no rows is NULL, so wrap it in `COALESCE`.

## Writing The Solution

The first tab is the ledger version. The second sums each source on its own and joins to a list of days.

[[code-tabs]]

## Testing / Reflection

Test a payout with no sales, a refund made on a later day, a day paid in parts, 2 equal sales and empty tables.

**Time complexity:** grouping `N` ledger rows is `O(N log N)`; each of the 2 summaries scans the merchant days once.

> **Note:** Report the gap as absolute values. An extra payment and a short payment would otherwise cancel each other and hide both problems.

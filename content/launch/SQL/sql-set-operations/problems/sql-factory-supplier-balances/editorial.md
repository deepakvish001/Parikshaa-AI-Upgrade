## Problem

**Give every supplier one line with `billed`, `paid` and `balance`, built from 3 registers.**

## Understand The Problem

- Every supplier appears, so `suppliers` drives the result.
- The 3 registers do not match row by row. A bill has no partner payment.
- Two equal bills are still 2 bills.

## Coming Up With The Solution

**Why this example?** Take a supplier with 2 bills of 2500. The true total is 5000.

Joining all the registers to `suppliers` pairs every bill with every payment and inflates the sums. So we do not join them side by side. **We stack them one under the other**, giving each row a `billed` and a `paid` value, with 0 in the column it does not use.

Which stacking? `UNION` removes repeated rows, so those two 2500 bills become one. `UNION ALL` keeps every row.

> **Note:** Use `UNION ALL` when each row is a separate event. Use `UNION` only when you truly want each distinct row once.

## Writing The Solution

The stacked rows go into a CTE. A `LEFT JOIN` keeps suppliers with no entry, and `COALESCE` turns their NULL sums into 0. The second tab uses one subquery per register.

[[code-tabs]]

## Testing / Reflection

In the first sample, Bharat Castings gives the rows (8000, 0), (1200, 0) and (0, 3000). The sums are 9200 and 3000, so the balance is 6200.

**Time complexity:** the 3 registers are scanned once, then joined and grouped, and the result is sorted: about `O(n log n)` for `n` rows. `UNION ALL` itself does no sorting, while `UNION` must do extra work to find repeats.

> **Note:** Test any money report with two identical entries. It catches a missing `ALL` at once.

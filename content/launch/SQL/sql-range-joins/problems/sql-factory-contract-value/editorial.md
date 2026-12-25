## Problem

**Price each order with the contract that was running on its date, then total it per supplier.**

## Understand The Problem

- The match needs 3 things: supplier, part and date inside the period.
- Both end dates are included.
- A running contract has `valid_to` as NULL.
- An unpriced order still counts in `orders`.

## Coming Up With The Solution

Matching on supplier and part alone gives one row for **every** period, so orders are counted again and again. The date range is what picks one row.

**Put the whole date range in the `ON` clause of a `LEFT JOIN`.**

Since periods never overlap, each order then has 0 or 1 match. `COUNT(*)` is the number of orders, and rows where `contract_id` is NULL are the unpriced ones.

In sample 1, both COIL orders are before April, so both use 40 and the value is 600, even though a price of 50 also exists.

**Why this example?** It shows that the newer price must not touch old orders.

> **Note:** ISO date text sorts like dates, so `>=` and `<=` work directly.

## Writing The Solution

The first tab joins on the range. The second looks up one price per order with a subquery.

[[code-tabs]]

## Testing / Reflection

Test orders on the first and last day of a period, after all periods, and a part with a contract from another supplier only.

> **Note:** A free price of 0 is priced, so check for a missing contract, not for a zero value.

**Time complexity:** each order is compared with the contracts of its supplier and part, then grouping sorts in `O(n log n)`. An index on (`supplier_id`, `part_code`) helps.

**Common mistakes:** leaving out the end date, losing running contracts and using an inner join.

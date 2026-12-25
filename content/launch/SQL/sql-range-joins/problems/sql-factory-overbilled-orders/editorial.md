## Problem

**List the orders where more pieces are billed than accepted.**

## Understand The Problem

- An order has 0 or more receipts and 0 or more invoices.
- Receipts and invoices are not linked to each other.
- An order with bills and no receipts is the most important one to catch.
- Missing and NULL quantities add nothing.

## Coming Up With The Solution

Joining `receipts` and `invoices` to the order together pairs every lot with every invoice. With 2 lots and 2 invoices you get 4 rows, and both sums double.

**Add up each child table on its own, one row per order, and only then join.**

So `received` and `billed` each group by `po_id`. Both are joined with `LEFT JOIN`, and `COALESCE` turns a missing total into 0.

In sample 1, PO 102 has 80 accepted and 90 billed, so it is listed with 10 extra pieces.

**Why this example?** It is the plain case, with 1 lot and 1 invoice.

> **Note:** `SUM(DISTINCT ...)` does not repair a doubled join. 2 real lots of 50 would be counted once.

## Writing The Solution

The first tab aggregates before the join. The second stacks both tables with `UNION ALL` and sums once.

[[code-tabs]]

## Testing / Reflection

Test 2 equal lots, several invoices for one lot, an order billed with no receipt and a credit note.

> **Note:** When 2 tables hang from the same parent, joining both is almost always a sign of multiplied rows.

**Time complexity:** each child table is read and grouped once, `O(n log n)`, then joined by `po_id` and sorted.

**Common mistakes:** summing after the double join, using `DISTINCT` to hide it, and an inner join that loses unreceived orders.

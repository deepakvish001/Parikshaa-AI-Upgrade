## Problem

**Total the value of delivered items for each customer, biggest first.**

## Understand The Problem

The path is `customers` to `orders` to `order_items`. Each arrow is one join condition.

- `delivered_on IS NOT NULL` picks delivered orders. Writing `<> NULL` returns nothing.
- Money per line is `quantity * unit_price`.
- Names repeat, so a group is a `customer_id`.
- Inner joins drop customers with no delivered item, which is what the task wants.

## Coming Up With The Solution

Ravi has 2 delivered orders, worth 250 and 270. After the joins he has 1 row for each item, and `SUM` adds them to 520.

**Why this example?** It shows that the joins make 1 row per item, not per customer, so we have to group.

**Join along the keys first, then group at the level the answer asks for.**

> **Note:** A third table is just one more `JOIN ... ON`. Check that every table is linked to one already in the query.

## Writing The Solution

The reference joins all 3 tables and groups. The second tab totals by id first and fetches names at the end.

[[code-tabs]]

## Testing / Reflection

On sample 1 the answer is Ravi 520 and then Asha 500. Asha's undelivered order of 2000 is filtered out.

> **Note:** Group by the id even when you only care about names. 2 people called Neha are still 2 customers.

**Time complexity:** the joins use primary key lookups, grouping and sorting cost `O(n log n)` for `n` items.

**Common mistakes:** grouping by `name`, summing `unit_price` alone, and counting undelivered orders.

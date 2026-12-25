## Problem

**List paid orders of registered customers with the customer's name and city, biggest first.**

## Understand The Problem

An order stores only `customer_id`. The name and city live in `customers`, so we need both tables.

- A guest order has `customer_id` NULL. NULL equals nothing, so it matches no customer.
- Only `'paid'` orders count.
- Two orders can have the same amount, so the tie-break `order_id DESC` fixes the order.

## Coming Up With The Solution

Take order 102 of customer 1. We look for the row in `customers` whose `customer_id` is 1 and glue the two rows together. That is an inner join.

**Why this example?** Sample 1 also has a guest order and a cancelled order, the two rows that must disappear.

**An inner join keeps only pairs that match**, so the guest order goes away without any extra test.

> **Note:** Join on the columns that mean the same thing. `order_id` and `customer_id` are both integers, so SQL will happily match them and give wrong names without any error.

## Writing The Solution

Join on `customer_id`, filter on `status`, then sort. The second tab writes the same join with a comma and `WHERE`.

[[code-tabs]]

## Testing / Reflection

In sample 1 the join removes order 103, the filter removes order 104, and the sort puts 105 before 102 because both cost 900.

> **Note:** Never rely on the order in which rows are stored. Write the full sort.

**Time complexity:** one scan of `orders` with a primary key lookup for each, then a sort: `O(n log n)`.

**Common mistakes:** a `LEFT JOIN`, which brings guest orders back with NULL names, and a sort on `amount` alone.

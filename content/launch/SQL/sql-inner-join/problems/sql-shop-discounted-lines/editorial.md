## Problem

**Find order lines charged below the list price and the rupees saved on each line.**

## Understand The Problem

The 2 prices live apart: `unit_price` on the line, `list_price` on the product. A join puts them in one row so we can compare them.

- At the list price nothing is saved, so the test is strictly `<`.
- A NULL `list_price` makes the comparison unknown, and `WHERE` drops the row.
- 2 identical lines are 2 sales and both stay.

## Coming Up With The Solution

Line 2 sells 4 mugs at 150 each while the list price is 200. One mug saves 50, so the line saves 200.

**Why this example?** The per-unit saving and the line saving differ, so it shows that `quantity` is needed.

**Join first, then compare columns from both sides.** Each line matches exactly one product, because `product_id` is the primary key of `products`, so the join never adds rows.

> **Note:** A condition that compares the two tables can sit in `WHERE`. For an inner join it gives the same rows as in `ON`, and `WHERE` reads more clearly.

## Writing The Solution

The reference joins, filters and computes in one query. The second tab names the per-unit discount first.

[[code-tabs]]

## Testing / Reflection

On sample 1, 3 lines qualify: 1, 2 and 5. Lines 3 and 4 fail the test.

> **Note:** Do not add `DISTINCT` to tidy the output. It can merge 2 real sales that look alike.

**Time complexity:** one scan of `order_items` with a primary key lookup, then a sort: `O(n log n)`.

**Common mistakes:** forgetting `quantity`, and using `<>`, which also returns lines sold above the list price.

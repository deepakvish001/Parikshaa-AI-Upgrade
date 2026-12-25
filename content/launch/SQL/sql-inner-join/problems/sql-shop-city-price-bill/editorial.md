## Problem

**Bill every order with the prices of its own city, counting only lines that have a price there.**

## Understand The Problem

One row of `city_prices` is identified by `product_id` and `city`. But an order line has no city: it is on the order.

- Join `orders` to `order_items` first, so each line knows its city.
- Then match the price on both columns.
- A NULL city equals nothing, so those orders drop out.
- A price of 0 is still a price, so such a line counts.

## Coming Up With The Solution

Order 2 goes to Delhi and has products 10 and 30. The Delhi rows give 120 and 25, so the bill is 120 + 4 × 25 = 220.

**Why this example?** Product 10 also has a Pune price of 100. Matching on the product alone would pick up both rows.

**The 2 halves of a composite key can come from 2 different tables.**

> **Note:** A join can refer to any table written before it, so `cp` can use columns of both `o` and `i`.

## Writing The Solution

The reference chains 2 joins. The second tab first builds lines that carry their city.

[[code-tabs]]

## Testing / Reflection

On sample 1 order 3 vanishes: product 30 has no Kochi price, and an inner join keeps matches only.

> **Note:** Compare `priced_lines` with the real number of lines on your data. A larger number means the join multiplied rows.

**Time complexity:** each line finds its price through the primary key index, then grouping and sorting cost `O(n log n)`.

**Common mistakes:** joining the price on the product only, using a `LEFT JOIN`, and forgetting `quantity`.

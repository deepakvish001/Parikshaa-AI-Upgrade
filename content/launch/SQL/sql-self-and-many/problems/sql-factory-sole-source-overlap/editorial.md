## Problem

**Find product pairs that would both be hit if one supplier stopped, and count such suppliers.**

## Understand The Problem

- Only open offers count: `ended_on IS NULL`.
- 2 offers from the same supplier are still 1 source.
- A common supplier does not need a common part.
- Each pair appears once, with the smaller id first.

## Coming Up With The Solution

Work in 3 small steps.

1. `sole`: group open offers by part and keep parts with `COUNT(DISTINCT supplier_id) = 1`.
2. `depends`: join `bom` to `sole` and keep distinct (product, supplier) rows. This is a new many-to-many list.
3. Self join `depends` on the supplier with `x.product_id < y.product_id`, then count per pair.

**Join the 2 products on the supplier, not on the part.**

In sample 1, part 10 has only supplier 501, and products 1 and 2 both use it, so they form 1 pair.

**Why this example?** Part 11 has 2 suppliers, so losing one of them does not count.

> **Note:** Without `DISTINCT` in `depends`, a product with 2 parts from one supplier counts that supplier 2 times.

## Writing The Solution

The second tab skips the middle table: it joins offers and `bom` 2 times and uses `NOT EXISTS` for the single source test.

[[code-tabs]]

## Testing / Reflection

Test a supplier reaching 2 products through different parts, repeated offers, ended offers and repeated `bom` lines.

> **Note:** Counting after a many-to-many self join is where numbers get doubled. Make both sides unique first.

**Time complexity:** grouping offers and lines needs sorts, `O(n log n)`. The self join makes one row per supplier and pair of dependent products, so a very common supplier costs about the square of its products.

**Common mistakes:** joining on `part_id`, using `COUNT(*)` for the single source test, and counting ended offers.

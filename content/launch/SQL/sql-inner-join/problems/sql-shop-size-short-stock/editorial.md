## Problem

**Report order lines that want more units than the stock of the same product and size.**

## Understand The Problem

Stock belongs to a pair: a product and a size. `product_id` alone does not identify a row of `variants`; the primary key is (`product_id`, `size`).

- A NULL `stock` means unknown. `quantity > NULL` is not true, so the line is not reported.
- Equal quantity and stock can be packed.
- A line with no variant row has nothing to compare with, and the inner join drops it.

## Coming Up With The Solution

Line 2 asks for product 10, size L. Product 10 has two rows, M with 5 and L with 1. Only the L row is right.

**Why this example?** If we matched on the product alone, line 2 would also meet the M row, and other lines would be compared with stock of a different size.

**When the key has two columns, the join condition needs two columns.** Put both in `ON` with `AND`.

> **Note:** Before writing a join, ask which columns make one row unique on the other side. Join on all of them.

## Writing The Solution

The reference spells out both conditions. The second tab uses `USING`, which works because the names match.

[[code-tabs]]

## Testing / Reflection

On sample 1 lines 2 and 4 are reported. Line 1 wants 3 of 5 and line 3 wants 8 of 8.

> **Note:** A join that returns more rows than the driving table is a sign of a missing condition.

**Time complexity:** each line does one lookup in the primary key index, so `O(n log v)` for `n` lines and `v` variants.

**Common mistakes:** joining on `product_id` only, writing `>=`, and turning a NULL stock into 0.

## Problem

**Count the menu items in each price band, with the cheapest and dearest price of the band.**

In the sample there are four budget items, two regular and one premium.

## Understand The Problem

> **Note:** A group does not have to be a stored column. Any value you can compute for a row can be grouped on.

- **Limits:** 30 is budget, 80 is regular.
- **NULL price:** its own band, `'unpriced'`. It is still an item.
- **Order:** biggest band first, ties by name.

## Coming Up With The Solution

Picture three rows priced 30, 31 and NULL, and label each by hand: budget, regular, unpriced.

**Why this example?** The first two sit on either side of a limit, and the third answers no price question at all.

`CASE` does this labelling. It checks the `WHEN` lines from top to bottom and stops at the first true one, so after `price <= 30` the next line only needs `price <= 80`.

> **Note:** `NULL <= 30` is not true, and neither is `NULL <= 80`. Without its own `WHEN`, a NULL price lands in `ELSE`.

Once every row has a label, this is an ordinary `GROUP BY`.

## Writing The Solution

Write the `CASE` as `band`, group by it, and add `COUNT(*)`, `MIN` and `MAX`. The second tab computes the label in a CTE first, which some people find easier to read.

[[code-tabs]]

## Testing / Reflection

Test 30, 31, 80 and 81, a free item at 0, and a menu that is entirely unpriced: one row, count of rows, and NULL for both prices.

**Time complexity:** one scan plus grouping, at most `O(n log n)`. The final sort has at most four rows.

**Common mistakes:** forgetting the NULL line; `<` where the limit is included; `COUNT(price)`, which reports 0 for the unpriced band.

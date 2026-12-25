## Problem

**List every order whose final amount, after any discount, is 50 rupees or more.**

In the sample, order 1 pays 80 and order 3 pays 70. The samosa order has no discount typed in, so it pays its full 30 and stays out.

## Understand The Problem

Any sum with NULL in it gives NULL. So `60 - NULL` is not 60, it is unknown. `WHERE` keeps a row only when the test is true, and `NULL >= 50` is not true.

> **Note:** A missing discount silently removes a full-price order. No error appears, the row is just gone.

## Coming Up With The Solution

Take four orders: discount given, discount NULL, discount 0, and a final amount of exactly 50.

**Why this example?** It separates "no value" from "zero", and it checks that `>=` includes 50.

The story says NULL means no discount, so `COALESCE(discount, 0)` states exactly that: use the discount if there is one, otherwise 0.

## Writing The Solution

Subtract after the replacement, and filter on the final amount, not on the menu price. `WHERE` runs before the `SELECT` names exist in standard SQL, so repeat the expression there.

The second tab replaces the whole result instead: if the subtraction is NULL, the answer is `price`.

[[code-tabs]]

## Testing / Reflection

Check a discount equal to the price: the order pays 0 and is left out. An order of 90 with discount 90 must not appear just because its menu price is high. An empty table gives no rows.

**Time complexity:** one scan tests each row once, `O(n)`. Sorting by the primary key needs no extra work in SQLite.

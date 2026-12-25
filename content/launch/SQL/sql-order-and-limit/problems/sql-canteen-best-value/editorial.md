## Problem

**Find the 3 snacks that give the most grams per rupee.**

In the sample, Poha gives 200 grams for 20 rupees, which is 10 grams per rupee, more than any other item.

## Understand The Problem

The value is a calculation, not a stored column. SQL lets you sort by an expression.

> **Note:** In SQLite, an integer divided by an integer drops the fraction: `90 / 20` is `4`, not `4.5`.

So two items with different values can look equal. Multiply by `1.0` first to keep the fraction.

## Coming Up With The Solution

Take 90 grams for 20 rupees and 100 grams for 25 rupees.

**Why this example?** The true values are 4.5 and 4, but integer division gives 4 for both, and then the tie-break picks the wrong one.

Then add the tie-breaks: `price` ascending, and `name` ascending. Names are unique, so the order is complete. Finally, `LIMIT 3` keeps the first three rows.

## Writing The Solution

Sort by the value going down, then by the two tie-breaks, and limit the result. The second tab sorts by rupees per gram going up, which is the same order.

[[code-tabs]]

## Testing / Reflection

Check two items with equal value, such as 100 grams for 20 and 50 grams for 10: the 10 rupee one comes first. With two items in the table, both are returned.

**Time complexity:** one scan of `n` rows and a sort, so `O(n log n)`.

**Common mistakes:** integer division, and leaving out the tie-break.

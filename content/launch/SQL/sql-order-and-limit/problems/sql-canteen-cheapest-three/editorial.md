## Problem

**Show the name and price of the three cheapest canteen items, cheapest first.**

## Understand The Problem

We need only three rows, but we cannot know which three until the items are in order of price. So the work has two steps: sort, then cut.

> **Note:** `LIMIT` alone means "any three rows". It means "the best three" only after `ORDER BY`.

What if two items cost the same? The task says the name decides, from A to Z.

## Coming Up With The Solution

Imagine the price list written on paper slips. Arrange the slips from cheap to costly, then take the top three.

Suppose tea costs 10, and Samosa, Banana and Vada all cost 15. **Why this example?** Only two of the three items at 15 fit. Sorting by price alone does not say which two, but sorting by `price` and then `name` picks Banana and Samosa every time.

`ORDER BY price, name` builds the full list, and `LIMIT 3` keeps its first three rows. If the table has only two items, we simply get two.

## Writing The Solution

Select `name` and `price`, sort by both rules, and cut at three.

[[code-tabs]]

## Testing / Reflection

On the sample, the sorted prices are 8, 10, 20, 30, 45, so Bun, Chai and Idli are returned.

**Time complexity:** the database reads all `n` rows. With `LIMIT` it only has to remember the best three, so the sort costs about `O(n log 3)`, which is close to `O(n)`. An index on (`price`, `name`) lets it stop after three rows.

**Common mistakes:** leaving out the second sort column, breaking ties by `item_id`, or putting `name` first.

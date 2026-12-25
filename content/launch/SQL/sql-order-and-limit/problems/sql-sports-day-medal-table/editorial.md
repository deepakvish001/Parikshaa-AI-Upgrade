## Problem

**List every house with its medals, ranked by gold, then silver, then bronze, then name.**

## Understand The Problem

This is one sort with four rules. No row is removed and nothing is added up.

> **Note:** A medal table does not use the total. One gold ranks above any number of silvers.

The first three rules go from large to small. The last one, the house name, goes from small to large. So we must give the directions column by column.

## Coming Up With The Solution

Start with two houses that have 3 gold each: Blue with 4 silver and Red with 2. **Why this example?** Gold cannot separate them, so the second rule has to.

`ORDER BY` reads its columns from left to right. It looks at the next column only when all the earlier ones are equal.

A common slip is `ORDER BY gold, silver, bronze DESC`. Here `DESC` belongs to `bronze` alone, and `gold` is still ascending, which puts the weakest house on top. Write `DESC` after every column that needs it.

The final rule matters when all three counts are equal. Without it, the order of those houses is not fixed.

## Writing The Solution

Select the four columns and give four sort keys, three descending and one ascending.

[[code-tabs]]

## Testing / Reflection

On the sample, Blue (3, 4) comes before Red (3, 2), then Green and Yellow.

**Time complexity:** one scan of `n` rows, then a sort of `O(n log n)`. A school has only a few houses, so it is instant.

**Common mistakes:** one `DESC` for the whole list, sorting by the total, or forgetting the silver and bronze rules.

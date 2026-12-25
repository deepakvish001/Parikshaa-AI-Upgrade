## Problem

**Show each dish with its price after adding 5 percent tax.**

In the first sample `Thali` costs 100, so the board shows 105.

## Understand The Problem

The new price is not stored anywhere. The query has to work it out for each row and give the column the name `price_with_tax`. All prices are multiples of 20, so 5 percent is always whole rupees.

> **Note:** In SQLite, a whole number divided by a whole number stays whole: `40 / 100` is 0, not 0.4.

## Coming Up With The Solution

You can write arithmetic next to column names, and SQL does it once for every row. First find the tax, then add it to the old price. For the tax, multiply by 5 first and divide by 100 last.

**Why this example?** Take a `Samosa` at 40. `40 * 5 / 100` gives 2, so the price is 42. Writing `40 / 100 * 5` gives 0, so the tax is lost. A price of exactly 100 would hide this.

## Writing The Solution

Select `name`, then `price + price * 5 / 100 AS price_with_tax`. The word `AS` gives the new column its name. The second tab does the same with one factor, `price * 105 / 100`.

[[code-tabs]]

## Testing / Reflection

Try a free item: 0 stays 0. Try a dish listed twice: both rows appear.

**Time complexity:** one scan of `menu` with a little arithmetic per row, `O(n)`. No sorting and no index.

**Remember:** multiply first, divide last, and name every column you calculate.

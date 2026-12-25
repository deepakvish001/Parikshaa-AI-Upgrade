## Problem

**Find restaurants whose average billed order is higher than the average billed order of their city.**

## Understand The Problem

Both averages must come from the same set of orders: delivered, with a known amount. The comparison is strict, and the city average is per order.

> **Note:** An average of averages gives a tiny kitchen with 1 order the same weight as a busy one with 500 orders.

## Coming Up With The Solution

Take a city where one restaurant has 8 orders of 100, a second has 1 order of 300 and a third has 1 order of 500. **Why this example?** The volumes are uneven, so the two readings of "city average" split. Per order it is 1600 / 10 = 160 and both small places qualify. The average of the three averages is 300, and only the third one does.

So we build the answer in named steps:

1. `billed`: the orders that count, with city and name.
2. `per_restaurant`: average for each restaurant.
3. `per_city`: average for each city, again from `billed`.

The filter is written once, in step 1, and both later steps reuse it. That is the real gain of a CTE here: the two averages cannot drift apart.

## Writing The Solution

Join step 2 with step 3 on `city`, filter with `>`, and round only in the final `SELECT`.

[[code-tabs]]

## Testing / Reflection

Check a city with a single restaurant: its average equals the city average, so it is never listed. A restaurant with only NULL bills drops out in step 1. **Time complexity:** one join of orders with restaurants plus two groupings, about `O(N log N)` for `N` orders.

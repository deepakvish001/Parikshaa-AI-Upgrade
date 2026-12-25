## Problem

**Find rider and day pairs with deliveries in at least 2 different cities.**

## Understand The Problem

The city is not on the attempt; it comes from `addresses`. The name comes from `riders`. After joining, we have one row per delivered door with its city. Then we group.

## Coming Up With The Solution

**The key idea: join first, then group by rider and day, then count different cities.**

A small case: a rider delivers 2 times in Thane and 1 time in Mumbai. **Why this example?** `COUNT(a.city)` says 3, but there are only 2 cities. `COUNT(DISTINCT a.city)` says 2, and `COUNT(*)` gives the 3 drops.

The group is rider **and** day. Thane on Monday and Mumbai on Tuesday earn nothing.

> **Note:** Group by `rider_id`, not only by name. 2 riders called Ravi must stay separate.

## Writing The Solution

Keep only `'delivered'` rows in `WHERE`, because it removes rows before grouping. Test the number of cities in `HAVING`, because it looks at whole groups. `date(attempted_at)` cuts off the time. The other tab builds the city list first with `DISTINCT` and groups that.

[[code-tabs]]

## Testing / Reflection

In the sample, Ravi delivers in Thane and Mumbai on 1 August, so he gets one row. Sana has 1 drop, in Kalyan, so she is left out.

**Time complexity:** one scan of `attempts` with key lookups, then grouping by sort, so `O(T log T)` for `T` attempts.

> **Note:** `WHERE` filters rows; `HAVING` filters groups.

**Common mistakes:** counting cities without `DISTINCT`, grouping without the day, and forgetting that failed visits do not count.

## Problem

**List the van parcels that are heavier than every weighed bike parcel.**

## Understand The Problem

The limit is not written anywhere. It is a value we must calculate from the same table: the heaviest bike parcel.

- Strictly more: an equal weight does not count.
- Unweighed parcels are ignored.

## Coming Up With The Solution

**Get the one number with a query, then use it inside `WHERE`.** A subquery that returns a single value is called a scalar subquery.

Suppose the first bike parcel weighs 500 g and another bike parcel weighs 12000 g. **Why this example?** If the inner query has no `MAX`, SQLite takes only the first row, 500, and lets far too many vans through.

> **Note:** You cannot write `weight_g > MAX(weight_g)` in `WHERE`. An aggregate needs its own query.

`MAX` skips NULL values by itself. When there is no weighed bike, `MAX` gives NULL. A comparison with NULL is never true, so no rows come out, exactly as asked.

## Writing The Solution

The first tab places the subquery directly in the condition. The second names the value in a CTE and attaches it to every row.

[[code-tabs]]

## Testing / Reflection

On the sample the inner query gives 9000. Van weights 12000 and 15500 pass, 7000 does not, and the heavier one is printed first.

> **Note:** Do not wrap the value in `COALESCE(..., 0)` by habit. Here it would turn "nothing to compare with" into "everything is heavier".

**Time complexity:** one scan finds the maximum, one scan filters, then the matching rows are sorted: about `O(n log n)` in the worst case. An index on `(vehicle, weight_g)` makes the maximum very quick.

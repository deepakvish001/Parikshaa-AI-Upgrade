## Problem

**Find hubs that hold more parcels than the average over all hubs.**

## Understand The Problem

There are two levels of counting: parcels per hub, and then one average to compare with.

- Empty hubs are part of the average.
- Parcels on the road are not.

## Coming Up With The Solution

**The average is one number, so get it from its own query and compare each group with it in `HAVING`.**

Take 3 hubs holding 4, 2 and 0 parcels. **Why this example?** The true average is 6 / 3 = 2, so only the first hub is above. If we average the groups that exist in `parcels`, we get 6 / 2 = 3, and the empty hub silently disappears from the sum.

So divide `COUNT(hub_id)`, which skips NULL, by the number of rows in `hubs`.

> **Note:** Multiply by `1.0` to keep the fraction. Integer division cuts it off, a habit that gives wrong answers in other comparisons.

## Writing The Solution

The first tab filters groups with a scalar subquery. The second builds the count of every hub first with `LEFT JOIN`, zeros included, so a plain `AVG` is correct there.

[[code-tabs]]

## Testing / Reflection

On the sample the average is 9 / 3 = 3. Only Andheri, with 5, is above it.

> **Note:** An inner join is safe in the first tab because a hub with 0 parcels can never be above the average. It is not safe for computing the average.

**Time complexity:** one scan to count the average, one join and grouping over `parcels`, then a small sort: about `O(P log H)` with `P` parcels and `H` hubs.

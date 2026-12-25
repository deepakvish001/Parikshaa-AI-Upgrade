## Problem

**Find pairs of people who share 2 or more trips.** The link table `trip_members` says who was where.

## Understand The Problem

A pair is made inside one trip, so join `trip_members` to itself on `trip_id`. Then count trips per pair.

> **Note:** A link table can hold the same link 2 times. Ask what you are counting: rows or trips.

## Coming Up With The Solution

1. 2 friends on trips 10 and 20. **Why this example?** The normal pair.
2. A ticket that was re-issued. **Why this example?** 2 rows on each side make 4 joined rows for one trip.
3. One friend cancelled. **Why this example?** Both tickets must be checked, not just one.

**`a.traveller_id < b.traveller_id` removes self pairs and mirror pairs in one stroke.** Group by ids, since names can repeat. The names are only there to be shown, so we join `travellers` after the pair is made, once for each side. The limit of 2 trips is about groups, so it sits in `HAVING`, not in `WHERE`.

## Writing The Solution

The first tab counts distinct trips. The second removes repeats before joining, which also keeps the join smaller.

[[code-tabs]]

## Testing / Reflection

In the first sample the pair (1, 2) has trips 10 and 20, so 2. The pair (1, 3) has only trip 10.

**Time complexity:** a trip with `k` tickets makes about `k^2 / 2` pairs, so the join costs the sum of that over all trips. An index on `trip_id` finds the partners; grouping then sorts the pairs.

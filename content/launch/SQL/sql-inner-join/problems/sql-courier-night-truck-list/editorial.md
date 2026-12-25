## Problem

**Show parcels of 1000 g or more that travel between two different cities, with both hub names.**

## Understand The Problem

One parcel row points at the `hubs` table **twice**: once through `from_hub` and once through `to_hub`. We need the name and city of both hubs on the same row.

## Coming Up With The Solution

**The key idea: join the same table two times, with two aliases.** Call one `o` (origin) and the other `d` (destination). Each alias behaves like its own copy of `hubs`.

A small case: a parcel goes from hub 1 to hub 2, and both hubs are in Pune. **Why this example?** The hub ids differ, but the city does not, so this parcel must stay out. That is why we compare `o.city` with `d.city`, not `from_hub` with `to_hub`.

A parcel with NULL `to_hub` matches no row of `d`, so an inner join drops it, which is what we want.

> **Note:** "1000 grams or more" includes 1000. Use `>=`.

## Writing The Solution

Join `parcels` to `hubs` as `o`, join again as `d`, filter on city and weight, then sort by `parcel_id`. The other tab finds each hub name in a different way.

[[code-tabs]]

## Testing / Reflection

In the sample, parcel 1 goes from Pune to Nagpur with 2500 g, so it is listed. Parcel 2 stays inside Pune with 800 g. Parcel 3 is only 400 g.

**Time complexity:** one scan of `parcels`, with two primary key lookups in `hubs` for each row, so `O(P log H)`. The output is already in `parcel_id` order when the scan follows the primary key.

> **Note:** Give aliases that say the role (`o`, `d`), not `h1` and `h2`. A swapped column then becomes easy to spot.

**Common mistakes:** comparing hub ids or hub names to decide "different city", using `>` for the weight, and a `LEFT JOIN` that lets unassigned parcels slip in.

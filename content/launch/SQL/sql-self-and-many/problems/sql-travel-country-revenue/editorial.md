## Problem

**Add up bookings per country, counting each booking once in each country.**

## Understand The Problem

Bookings and cities are linked many-to-many through `package_stops`. The link is per stop, but the question is per country.

> **Note:** When a join repeats rows, remove the repeats before you add, not inside `SUM`.

## Coming Up With The Solution

1. A tour of Kathmandu and Thimphu. **Why this example?** It counts fully in both countries, which is wanted.
2. A tour of Kathmandu and Pokhara. **Why this example?** The join gives 2 Nepal rows for one booking, which is not wanted.
3. 2 bookings of 15000 each. **Why this example?** `SUM(DISTINCT amount)` would add only one of them.

**Make the link unique at the level you report:** one row per (`package_id`, `country`). Once that list exists, each booking meets each of its countries exactly once. The status filter belongs to bookings, and the inner join leaves out countries that nobody has booked, which is what the task wants. `COALESCE` covers a country whose bookings are all free.

## Writing The Solution

Then a plain `COUNT(*)` and `SUM` are safe. The second tab asks with `EXISTS` instead.

[[code-tabs]]

## Testing / Reflection

In the first sample Nepal and Bhutan each get bookings 1 and 2: 40000 + 42000 = 82000, so Bhutan comes first by name.

> **Note:** Check one booking by hand: it should appear once under each of its countries.

**Time complexity:** building the distinct list sorts the `S` stops, `O(S log S)`. Then each booking joins to the few countries of its package and the result is grouped.

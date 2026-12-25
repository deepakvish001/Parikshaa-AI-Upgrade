## Problem

Find pairs of packages whose city **sets** are equal. Order and repeats do not count, and two empty routes are equal too.

## Understand The Problem

`A = B` means "A is inside B" **and** "B is inside A". One direction alone would call a one-city package a twin of a long tour that passes through that city.

## Coming Up With The Solution

"A is inside B" is a "for all" statement: every city of A is in B. In SQL we write it as **there is no city of A that B does not have**. That needs a `NOT EXISTS` inside a `NOT EXISTS`. We write it twice, once per direction.

- Candidate pairs come from `packages` joined to itself with `a.package_id < b.package_id`, so each pair appears once.
- Starting from `packages`, not from stops, keeps the empty routes. For two empty routes there is no missing city, so both checks pass.

**Why this example?** In the first sample package 4 is inside package 1, but package 1 has Jaipur and Jodhpur which package 4 lacks. The second check rejects it. Packages 1 and 2 lose nothing either way, so they are the only pair.

> **Note:** Comparing the number of stop rows does not work. A route with repeats has more rows than cities.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Try empty routes, repeats, shuffled stops and one route inside another.

**Time complexity:** with P packages there are about P²/2 pairs. An index on `package_stops(package_id, city)` makes each city check one lookup. Without it each check scans the stops. The signature approach sorts the stops once and compares strings, so it suits large data.

**Equal sets: nothing missing on either side.**

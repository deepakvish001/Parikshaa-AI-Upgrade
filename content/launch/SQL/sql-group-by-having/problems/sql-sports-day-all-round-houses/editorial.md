## Problem

**Find houses with medals in three or more different events, and show the events and medals of each.**

In the first sample, only Ganga qualifies: 100m, Long jump and Relay. Kaveri has two medals, but both are in 100m.

## Understand The Problem

There are two different numbers per house: how many **medal rows** it has and how many **events** those rows cover.

> **Note:** `position <= 3` is not true for NULL, so disqualified students drop out without a separate test.

## Coming Up With The Solution

Take a house with four relay medals and nothing else. **Why this example?** `COUNT(*)` says 4 and would give the trophy. `COUNT(DISTINCT event)` says 1.

Now take one student who wins in three events. **Why this example?** It counts, because the rule is about events, not about students.

So filter rows with `WHERE`, group by `house`, and test `COUNT(DISTINCT event)` in `HAVING`.

## Writing The Solution

One query can use both counts: `COUNT(DISTINCT event)` for `medal_events` and `COUNT(*)` for `medals`. The second tab first makes one row per (house, event) and then counts those rows.

[[code-tabs]]

## Testing / Reflection

On the first sample, the medal rows cover 3 events for Ganga, 1 for Kaveri and 1 for Narmada, so `HAVING` keeps Ganga with 3 medals.

**Time complexity:** one scan, then a sort by house and event to remove repeats, `O(n log n)`. An index on `(house, event)` helps both steps.

**Common mistakes:** `COUNT(*)` in `HAVING`, forgetting the position filter, and counting distinct students.

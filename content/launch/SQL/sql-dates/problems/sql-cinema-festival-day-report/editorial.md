## Problem

**Print one line for every day of the film festival, with the shows that ran and the tickets sold, even when the day had nothing.**

In the first sample, 6 November has no row in `shows`, yet the report must still print it with 0 and 0.

## Understand The Problem

> **Note:** A query can only group rows that exist. A quiet day has no row, so grouping `shows` alone can never print it.

- The first and last day come from `festival`, not from `shows`.
- A cancelled show counts for nothing. A day with only cancelled shows is still printed.
- A missing ticket count (NULL) adds no tickets, but the show still ran.

## Coming Up With The Solution

**Why this example?** Sample 1 has a quiet day, a cancelled show and a show outside the festival, so every rule appears once.

Build the list of days first. A recursive CTE starts at `first_day` and adds one day until it reaches `last_day`. Then `LEFT JOIN` the shows onto that list, so every day survives.

The cancelled test must sit in `ON`. In `WHERE`, it runs after the join and throws away a day whose shows were all cancelled.

> **Note:** `COUNT(*)` would give a quiet day 1, because the day itself is a row. Count `show_id`, and turn the empty `SUM` into 0 with `COALESCE`.

## Writing The Solution

The first tab builds dates directly. The second builds the offsets 0, 1, 2 and so on, totals each day first, and then joins.

[[code-tabs]]

## Testing / Reflection

Check a window whose first or last day is quiet, one that crosses a month end, and one with no shows at all. An empty `festival` table gives no rows.

**Time complexity:** with `D` days and `S` shows, building the days is `O(D)`. SQLite can index `shows` temporarily and join in about `O((D + S) log S)`; a plain nested scan would be `O(D × S)`.

**Make the calendar first, then hang the data on it.**

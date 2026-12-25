## Problem

**Per country, list the songs in the top three dense ranks by distinct listeners, ignoring skips.**

## Understand The Problem

The unit being counted is a person, not a play. One fan on repeat adds 1. The country belongs to the listener, so it comes from `users`.

> **Note:** Decide the grain first: here it is one row per `(country, song_id)`. Titles are not a key.

## Coming Up With The Solution

Take listener counts 9, 9, 7, 6, 4. **Why this example?** With `DENSE_RANK` the ranks are 1, 1, 2, 3, 4, so four songs make the chart. `RANK` gives 1, 1, 3, 4, 5 and drops the song with 6.

Filter the plays first (`seconds >= 30` also removes NULL), count `DISTINCT user_id` per group, rank inside the country, and keep ranks up to 3.

## Writing The Solution

A window result cannot be filtered in the same `SELECT`'s `WHERE`, so the ranking goes in its own CTE. Join the titles at the end.

The final order includes `title` and `song_id` only to make the output stable among songs that share a rank. They must not go into the ranking itself, otherwise ties would be broken and fewer songs would share a place. Keep the ranking order and the display order separate in your head.

[[code-tabs]]

## Testing / Reflection

Try a play of exactly 30 seconds, a repeat listener, two songs with one title, and a country with only skips (it does not appear). **Time complexity:** join, a distinct count and a sort per country, about `O(N log N)` for `N` plays.

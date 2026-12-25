## Problem

**Show each player's most recent batting score.**

## Understand The Problem

We need one whole row per player, not just the latest date. "Latest" is decided by `match_date`, then by `innings_id`. A NULL in `runs` is not an innings for this card.

> **Note:** "One row per group, the newest one" always needs a full ordering. If two rows can be equal, say which wins.

## Coming Up With The Solution

**Why this example?** A player has 34 on 2 November, then a "did not bat" on 9 November. The card must still show 34. So NULL rows are removed **before** we number anything.

`MAX(match_date)` per player finds the date, but joining back on it returns two rows on a double-header. Instead, number each player's innings from newest to oldest and keep number 1.

## Writing The Solution

Filter `runs IS NOT NULL`, apply `ROW_NUMBER()` partitioned by player and ordered by date and id, both descending, then keep `rn = 1` and join the name. The second tab keeps a row only if no later counted innings exists.

[[code-tabs]]

## Testing / Reflection

In the first sample, the NULL rows of Asha and Meera disappear first, so 34 and 52 are their number 1. Ravi's 0 is a real score and stays. A player with only NULL rows has nothing left and is not listed.

**Time complexity:** one scan, then a sort of the counted rows by player, date and id: `O(N log N)`. An index on `(player_id, match_date, innings_id)` can avoid the sort.

> **Note:** A window function cannot appear in `WHERE` of the same query, so we number in a CTE and filter outside.

**Common mistakes:** no tie-break on `innings_id`; numbering first and removing NULL rows afterwards, which loses the whole player.

## Problem

Show only the matches where a player's batting position differs from the match before. In sample 1, Asha goes 3, 3, 5, so only the move to 5 is listed.

## Understand The Problem

Every row is compared with one neighbour, then most rows are thrown away. Two kinds of NULL appear: "did not bat", and "there is no earlier match". They must not be confused.

> **Note:** `4 <> NULL` is unknown, so the row is dropped. `4 IS NOT NULL` is true. In SQLite, `a IS NOT b` compares values and treats two NULLs as equal.

## Coming Up With The Solution

**Why this example?** Picture 7, did-not-bat, did-not-bat, 7. The middle pair must stay silent, while both ends are real changes.

1. Inside each `player`, ordered by `match_date, match_id`, take `LAG(batting_pos)` as `old_pos`.
2. Also take `LAG(match_id)`. It is NULL only when there is no earlier match, because `match_id` is never NULL.
3. Outside the CTE keep rows where `prev_match IS NOT NULL AND old_pos IS NOT new_pos`.

The filter cannot sit beside the window, since `WHERE` runs first and would change who the neighbour is.

## Writing The Solution

The tabs show the window version and one that finds the previous match with a subquery and then joins to it.

[[code-tabs]]

In the second version the inner join removes first matches by itself.

## Testing / Reflection

Check two matches on one date, match numbers that run against dates, and a player who never bats.

**Time complexity:** one sort by player and date, `O(N log N)`, then a pass. The subquery version may scan per row, `O(N^2)` without a suitable index.

**Takeaway:** ask what NULL means before comparing.

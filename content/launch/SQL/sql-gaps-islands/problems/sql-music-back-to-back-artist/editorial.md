## Problem

**Find each listener's longest back-to-back run of one artist, keeping all ties.**

## Understand The Problem

"Back to back" is about neighbouring rows in one listener's ordered history, not about dates. The order is `played_at`, then `play_id`.

> **Note:** Names are labels, ids are identity. Two artists with the same name must never merge into one streak.

## Coming Up With The Solution

Take the history `A A ? A A`, where `?` is an unknown upload. **Why this example?** If you delete the unknown play first, you get one false streak of 4 instead of two streaks of 2.

Give every play a position, and a second position counted only among plays of the same artist. While one artist keeps playing, both rise by 1, so their difference stays fixed. When another play interrupts, only the first one moves, and the difference changes. So `(listener, artist, difference)` names a streak.

Ties are the second decision: `RANK` keeps all the longest streaks, while `ROW_NUMBER` would silently keep one.

## Writing The Solution

`ordered` numbers the plays, `streaks` groups them, `ranked` picks the winners, and joins on position fetch the first and last ids. The second tab finds changes with `LAG`; `IS NOT` compares NULL safely.

[[code-tabs]]

## Testing / Reflection

In the first sample, Meher ends with a track by one band called The Autos and then one by another: two streaks of 1, not one of 2.

**Time complexity:** two window sorts, `O(N log N)` for `N` plays.

**Common mistakes:** filtering NULL too early, grouping by name, dropping ties, and ordering by id.

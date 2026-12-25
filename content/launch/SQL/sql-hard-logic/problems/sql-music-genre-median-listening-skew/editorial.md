## Problem

**For each genre, compare the middle listener with the average listener.**

## Understand The Problem

The unit is a listener, not a play, so add up per listener first. The genre list comes from `tracks`, so silent genres survive.

> **Note:** For `n` rows, positions `(n + 1) / 2` and `(n + 2) / 2` are the same row when `n` is odd and the two middle rows when it is even.

## Coming Up With The Solution

**Why this example?** Ghazal has one heavy listener at 600. The mean jumps to 300 while the median stays at 200.

Without a median function, sort and pick by position. `ROW_NUMBER` must be used, not `RANK` or `DENSE_RANK`: equal totals are separate people and each takes a place.

The skew test needs no rounding. The mean is `sum / n` and the median is `m / 2`, where `m` adds the two middle values. So compare `2 * sum` with `m * n`, all integers. Rounding first could call a tiny gap balanced.

## Writing The Solution

`totals` sets the unit, `ordered` numbers it, `stats` folds each genre into three numbers, and the final `LEFT JOIN` brings back empty genres.

[[code-tabs]]

The second tab finds the middle from both ends and needs a tie-break by `listener` in both directions.

## Testing / Reflection

Try an even count, equal totals, a total of 0, crashed plays, an untagged track and a genre with no plays.

**Time complexity:** grouping and one sort per window, `O(n log n)`.

**Decide what one row means before you take a median.**

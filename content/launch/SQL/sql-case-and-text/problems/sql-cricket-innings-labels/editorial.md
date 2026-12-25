## Problem

**Give every innings one tag: did not bat, century, fifty, duck or other.**

## Understand The Problem

No row is removed or merged. We only add a column whose value depends on `runs` and `not_out`.

> **Note:** `runs` can be NULL, and NULL is not zero. A player who did not bat has not made a duck.

- 50 and 100 are inside their bands.
- 0 not out is not a duck.
- Sort by `innings_id`.

## Coming Up With The Solution

1. A batter out on 0 and another on 0 not out. **Why this example?** Same runs, different tag, so `runs` alone is not enough.
2. Scores of 49, 50, 99 and 100. **Why this example?** Every mistake about edges shows up here.

A `CASE` checks its branches from top to bottom and stops at the first true one. So `runs >= 100` must come before `runs >= 50`, and then the second branch automatically means 50 to 99. Put `runs IS NULL` first, so the missing value is handled on purpose and does not slip into `ELSE`.

A tempting wrong turn is `CASE runs WHEN NULL THEN ...`. That form compares with `=`, and `NULL = NULL` is never true.

## Writing The Solution

The first tab is the single `CASE`. The second builds each group separately and joins them with `UNION ALL`; it works, but every condition has to be kept apart by hand.

[[code-tabs]]

## Testing / Reflection

On the first sample, 112 stops at the century branch, 64 at fifty, Kabir's 0 with `not_out = 0` at duck, and 23 reaches `ELSE`.

**Time complexity:** one scan of `innings`, `O(N)`. The sort follows the primary key, so SQLite needs no extra sorting. The `UNION ALL` version scans the table five times.

**Order the branches from special to general, and decide about NULL before anything else.**

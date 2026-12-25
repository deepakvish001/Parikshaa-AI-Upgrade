## Problem

**Find the days on which an item's demand beat everything before it, and say which record fell.**

## Understand The Problem

Picks are not days, so add them up per day first. A day where every scan failed has no number at all, which is not the same as zero.

> **Note:** `SUM` of only NULLs is NULL. Turning it into 0 invents a day.

## Coming Up With The Solution

**Why this example?** BOLT dips to 8 and 7 before reaching 12. The 12 must be compared with 10, the record, and not with 7, yesterday.

The self join asks, for every day, "is there an earlier day at least as high?". A year of days per item means tens of thousands of comparisons per item. But all that matters about the past is one number, its maximum, and a window can carry that forward.

The frame must stop one row before the current day. If it includes today, a new record and an equalled record look the same.

## Writing The Solution

`daily` builds days, `marked` adds the best demand before each, `records` filters. Only then does `LAG` run, so "previous row" means previous record.

[[code-tabs]]

`LAG` cannot be computed before the filter, because it would point at yesterday again.

## Testing / Reflection

Test two shifts on a day, an equal record, a first day that is all NULL, returns that make demand negative, and dates across a leap day.

**Time complexity:** grouping and two window sorts, `O(n log n)`; the self join is `O(d²)` per item for `d` days.

**"Compared with everything before" is usually a running MAX, MIN or SUM, not a join.**

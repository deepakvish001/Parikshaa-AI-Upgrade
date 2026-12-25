## Problem

**Find the gate entries of November 2026 made late at night, from 22:30 to 04:00.**

## Understand The Problem

Dates are text like `2026-11-05` and times are text like `23:10`. Both have a fixed width with the biggest unit first, so text order is the same as time order.

> **Note:** `x BETWEEN a AND b` means `x >= a AND x <= b`. Both ends are included, and `a` must be the smaller one.

## Coming Up With The Solution

The date part is one range. The time part crosses midnight, so `BETWEEN '22:30' AND '04:00'` matches nothing: no time is both after 22:30 and before 04:00 in text order. We split it into two ranges and join them with `OR`.

The brackets matter. `AND` is done before `OR`, so without them the second time range ignores the date.

**Why this example?** An entry at `02:00` in September passes the query without brackets, although it is not in November.

## Writing The Solution

The second tab uses plain comparisons. Its upper date is "before 1 December".

[[code-tabs]]

## Testing / Reflection

On the first sample, entries 1 and 3 are kept. Entry 2 fails the time test and entry 4 fails the date test.

**Time complexity:** an index on `entry_date` would narrow the scan to one month; without it all `n` rows are read, `O(n)`, and the `k` results are sorted in `O(k log k)`.

**Common mistakes:** missing brackets, `>` where `>=` is needed, and leaving out the first or last day.

**When a range wraps around, write two ranges and bracket them.**

## Problem

For every station and logged day, find the rain of that day, the rain of the last 7 calendar days and how many of those days have a reading.

## Understand The Problem

The table has one row per reading, not one per day. A day can have 2 readings or none at all.

> **Note:** A missing day has no row, so "6 rows back" and "6 days back" are different places. The question asks about days.

## Coming Up With The Solution

**Why this example?** Take logged days 1, 2, 7 and 8 of a month. On day 8 the period is days 2 to 8. Counting rows would also take day 1, which is too old.

So work in 2 steps. First, `GROUP BY station, log_day` and replace a NULL total by 0. Now each day is exactly 1 row, so `COUNT(*)` in a window counts days.

Second, give the window a frame measured in days. A `RANGE` frame with a number compares values of the `ORDER BY` column. `julianday(log_day)` turns a date into a day number, so `6 PRECEDING` means "day numbers from 6 less up to this one". That is 7 days in all.

A self-join on the dates works too.

## Writing The Solution

The first tab uses 1 named window; the second is the self-join.

[[code-tabs]]

`PARTITION BY station` stops one station from borrowing another's rain.

## Testing / Reflection

Try a year end, 29 February and a gap of exactly 7 days.

**Time complexity:** grouping and ordering cost `O(N log N)`; the window then makes 1 pass. The self-join matches up to 7 days for each day.

**Takeaway:** use `ROWS` to count rows, and `RANGE` to measure distance.

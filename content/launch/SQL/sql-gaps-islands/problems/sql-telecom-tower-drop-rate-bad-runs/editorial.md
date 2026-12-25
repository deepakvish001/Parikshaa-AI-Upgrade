## Problem

**Report every stretch of 3 or more consecutive dates on which a tower's pooled drop rate was above its limit.**

## Understand The Problem

There are two levels. Sectors first become one row per tower per day, and only those days can form runs.

> **Note:** Do not average sector percentages. A sector with 10 calls must not weigh as much as one with 1000.

## Coming Up With The Solution

Take a limit of 2 and one day with two sectors: 1 drop in 10 calls and 10 drops in 1000 calls. **Why this example?** The average of the two rates is 5.5 and looks bad, but the tower dropped 11 of 1010 calls, about 1.1 percent. So the day is fine.

To stay in integers, compare `100 * dropped > limit * calls`. This avoids integer division, which would cut 2.5 down to 2, and it is false when there are no calls.

For runs, keep only the bad days, number them per tower and subtract the number from `julianday(day)`. The result is constant while dates are consecutive. A good day and a missing day both leave a hole, so both break the run without extra code.

## Writing The Solution

Aggregate by tower and day after dropping NULL counters, filter the bad days, then group by the date difference and keep groups of at least 3.

[[code-tabs]]

## Testing / Reflection

Test a rate exactly on the limit, a day with no rows and a run across a month end. **Time complexity:** grouping plus one window sort, `O(N log N)` for `N` readings.

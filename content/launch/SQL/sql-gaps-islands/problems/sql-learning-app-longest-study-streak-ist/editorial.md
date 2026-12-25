## Problem

**Find each learner's longest run of consecutive India dates with at least 10 minutes of study.**

## Understand The Problem

The rows are events, but a streak is made of days. So first turn events into days: shift the clock, group, and only then test the 10 minutes.

> **Note:** 20:00 UTC on 31 March is 01:30 on 1 April in India. Without the shift, both the day and the month are wrong.

## Coming Up With The Solution

Say a learner's study days are 30 March, 31 March, 1 April and 3 April. **Why this example?** It crosses a month end and has one missing day. Number the days 1, 2, 3, 4 and subtract that number from each date. The first three give the same result, because date and number both move by one. The missing 2 April makes the last one differ. That difference is the name of the streak.

Use `julianday`, not the day of the month, which jumps back to 1 and splits a real streak.

## Writing The Solution

Group events by learner and India date with `HAVING SUM(minutes) >= 10`. Number the days with `ROW_NUMBER`, group by the difference, then keep one streak per learner ordered by length and start date, both descending.

[[code-tabs]]

## Testing / Reflection

Test two 6-minute events on one day (it counts), one event with NULL minutes, and two equal streaks. **Time complexity:** grouping and window sorts, `O(N log N)` for `N` events.

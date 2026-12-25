## Problem

**Count the calendar days of the log and the minutes from the first train to the last.**

```text
Input   Output
5       2 495
22:50
23:40
00:15
06:00
07:05
```

The times go up from 22:50 to 23:40, then drop to 00:15, so midnight passed there. After that they go up again. That gives 2 days, and 495 minutes in all.

## Understand The Problem

- Each time is after the one before it, by at most 24 hours.
- An equal time means exactly one day later.
- The first day counts as day 1.

> **Note:** The number of days is not the minutes divided by 1440: two trains two minutes apart can fall on two days.

## Coming Up With The Solution

### Example 1: an equal time and a wrap

Take 08:00, 08:00, 07:00. The second train is 1440 minutes later, on day 2. The third is 23 hours after that, on day 3. The answer is 3 days and 2820 minutes.

**Why this example?** It holds both special cases, the equal time and the smaller time.

### Brute force

Move a clock minute by minute until it shows the next time. With 100000 trains this is up to 144 million steps, too slow in Python.

### Optimal

Turn each time into minutes since midnight. Compare it with the one before. If it is larger, the difference is `now - before` on the same day. If it is not larger, midnight has passed exactly once, so the difference is `now - before + 1440` and the day count goes up by 1. Add up the differences.

## Writing The Solution

Read the input, call `logSpan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:departure-log-days-and-minutes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating an equal time as zero minutes, or comparing only the first and the last time.

**When only the clock is written, each step down or equal is one midnight.**

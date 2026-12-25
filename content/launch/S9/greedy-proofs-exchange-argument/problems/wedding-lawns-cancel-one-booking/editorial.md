## Problem

**Cancel exactly one booking so that the fewest lawns are needed, and count the good choices.**

```text
Input   Output
3       1 2
1 6
4 9
10 12
```

The only busy stretch with 2 bookings is from 4 to 6, so cancelling one of those two helps.

## Understand The Problem

- The lawns needed are the largest number of bookings running together.
- A booking holds its lawn from `s` up to, but not including, `e`.
- The second number counts bookings, not distinct time ranges.

> **Note:** If no cancellation helps, every booking is a good choice, so the second number is `n`.

## Coming Up With The Solution

### Example 1: a peak that comes twice

Take bookings (0, 8), (1, 2) and (5, 6). Two run together from 1 to 2 and again from 5 to 6. Only (0, 8) covers both stretches, so the answer is 1 lawn, 1 way.

**Why this example?** Looking only at the first busy stretch would count two bookings.

### Brute force

Cancel each booking and count the peak again. Even with a fast sweep this is about 1.6 billion steps for 40000 bookings.

### Optimal

Call the largest count the peak. One cancellation lowers the count by at most 1, and only during its own hours. So the peak drops only if the booking covers all the stretches that reach the peak. A booking has no gaps, so it is enough to cover from the start of the first peak stretch to the end of the last one. Sort all start and end points, with ends first at the same hour, sweep once, then count the bookings that cover that range.

## Writing The Solution

Read the input, call `cancelOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-lawns-cancel-one-booki-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: processing a start before an end at the same hour.

**To cover many stretches with one interval, only the first and the last matter.**

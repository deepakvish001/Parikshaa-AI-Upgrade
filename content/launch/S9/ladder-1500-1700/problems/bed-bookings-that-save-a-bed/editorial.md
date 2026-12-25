## Problem

**Find the beds needed now, and how many single cancellations would lower that number.**

```text
Input   Output
3       2 1
1 5
3 8
6 9
```

The load is 2 from minute 3 to 5 and from 6 to 8. A helpful booking must cover both, and only 3 to 8 does.

## Understand The Problem

- Each booking covers its start but not its end.
- The beds needed equal the largest overlap.
- Equal bookings are separate bookings.

> **Note:** Cancelling one booking can lower the answer by at most 1.

## Coming Up With The Solution

### Example 1: two busy stretches

Take bookings 0 to 100, 1 to 3, 2 to 4, 10 to 12 and 11 to 13. The load is 3 from 2 to 3 and from 11 to 12. Only the booking 0 to 100 covers minute 2 and also lasts until minute 12, so the count is 1.

**Why this example?** The full load happens twice, so looking at one busy moment is not enough.

### Brute force

Cancel each booking and sweep the rest again. With 40000 bookings that is more than a billion steps.

### Optimal

A cancellation lowers the peak only if the booking covers every moment of full load. A booking is one unbroken stretch, so it is enough that it contains the first such moment and the last one. Sort all starts and ends, with ends first at equal times. Keep the running load. Note the start of the first stretch at the peak and the finish of the last one. Then count the bookings with `l ≤ first` and `r ≥ last`.

## Writing The Solution

Read the input, call `savingBookings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bed-bookings-that-save-a-bed-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling a start before an end at the same minute. That counts a bed twice when it is only handed over.

**To beat a maximum, one change must touch all the places where the maximum happens.**

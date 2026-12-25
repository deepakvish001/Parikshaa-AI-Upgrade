## Problem

**Place one extra shift of d minutes so that the longest time with at least k riders is as long as possible.**

```text
Input   Output
3 2 3   10
0 10
0 4
6 10
```

There are 2 riders from 0 to 4 and from 6 to 10, and 1 rider between. The spare covers 4 to 6 and the run becomes 10 minutes.

## Understand The Problem

- A shift from l to r covers r - l minutes.
- The spare adds 1 rider, so it helps only where exactly k - 1 riders are present.
- The spare may stick out before or after all shifts.

> **Note:** Times reach 10^9, so work with stretches, never with single minutes.

## Coming Up With The Solution

### Example 1: two holes and one wall

Take k = 1, d = 3 and shifts 0 to 2, 3 to 5 and 20 to 25. The holes are 2 to 3 and 5 to 20. A window starting at 2 covers 2 to 5, repairs the first hole and gives a run from 0 to 5. A window starting at 5 gives 3 to 8, a run of 5. A window ending at 20 gives 17 to 25, a run of 8. The answer is 8.

**Why this example?** The best window here ends at a hole, so trying only window starts would fail.

### Brute force

Try every start minute and scan the timeline. With minutes up to 10^9 this cannot run.

### Optimal

Sweep the events and list the stretches with fewer than k riders, including the endless ones at both sides. Below k - 1 is a wall. Sliding a window does not lower the run until one of its sides meets a stretch edge, so try only windows starting at a repairable start or ending at a repairable end. For starts, the run begins at the end of the previous stretch; move a pointer to the first stretch that is a wall or does not fit, and stop there, or at the window end if later. For ends, negate time, reverse the list and reuse the code.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-spare-rider-longest-rush-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that spare minutes left after a hole still extend the run into the next hole.

**When one extra window is placed, align it with an edge and let a pointer find how far it helps.**

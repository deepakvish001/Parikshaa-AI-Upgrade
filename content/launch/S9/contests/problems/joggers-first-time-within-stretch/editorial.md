## Problem

**Find the first moment at which the distance from the rearmost to the frontmost pahalwan is at most L.**

```text
Input   Output
3 2     2.333333333
0 4
10 0
9 1
```

The spread starts at 10 and falls by 4 metres a second. After time 2 another pahalwan is at the back or front, the fall slows, and the spread reaches 2 at time 7/3.

## Understand The Problem

- Speeds can be negative.
- Pahalwans pass each other, so the leader and the last one can change.
- The answer need not be a whole number.

> **Note:** Each position is a straight line in time. The maximum of lines is convex and the minimum is concave, so their difference is convex.

## Coming Up With The Solution

### Example 1: a spread that is smallest in the middle

Put pahalwans at 0 with speed 1 and at 10 with speed -1. The spread is 10 - 2t until time 5 and 2t - 10 after it. With L = 4 the good times run from 3 to 7.

**Why this example?** The good times are an interval, and testing only the fit would be wrong after time 7.

### Brute force

Each pair is close enough during an interval of time. Intersect all the intervals. That is over a billion pairs at the largest size.

### Optimal

A convex function never goes below the line that continues its slope. So from time t, with width w above L and slope s below 0, no time before t + (w - L) / -s can fit. Jump there and look again. The slope is the speed of the frontmost minus the speed of the rearmost. If it is zero or more while the width is above L, the spread never gets smaller again and the answer is -1. Each jump moves to a flatter part of the curve, so only a few jumps are needed. A binary search on "fits, or the slope is not negative" is correct too.

## Writing The Solution

Read the input, call `gatherTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:joggers-first-time-within-stre-run]]

The time complexity is O(n · k), k a small number of jumps and the extra space is O(n).

Common mistake: binary searching on the fit alone, which is not monotone.

**A convex curve stays above its tangent, so following the tangent down can never overshoot.**

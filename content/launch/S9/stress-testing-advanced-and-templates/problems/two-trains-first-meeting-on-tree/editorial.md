## Problem

**For two timed trips on a tree, find the first moment the trains are at the same point.**

```text
Input     Output
5 4       3
1 2       2
2 3       -1
3 4       0
2 5
1 4 4 1
1 4 5 4
1 2 3 4
3 3 3 1
```

In question 1 they run toward each other from distance 3, so they meet at minute 1.5 and the printed value is 3.

## Understand The Problem

- Both trains move at the same speed and start together.
- A meeting can be halfway along a track.
- A train is gone after it arrives.

> **Note:** Sharing a station is necessary but not enough: the times must agree.

## Coming Up With The Solution

### Example 1: a near miss

On the line 1-2-3-4-5, A goes 1 to 5 and B goes 3 to 1. A reaches station 3 at minute 2 while B left it at minute 0. They are head on over 1 to 3, p = 2, q = 0 and L = 2, so they meet at minute 1, between them at station 2.

**Why this example?** It shows that the meeting need not be at either end of the shared part.

### Brute force

Write both routes and compare positions every half minute. It is the checker for random small trees and all kinds of queries.

### Optimal

The shared part of two tree paths is one path. Its ends are the projections of `c` and `d` onto a–b, each the deepest of three lowest common ancestors. It is shared only if the projection lies on c–d. Let `p`, `r` be A's times at x, y and `q` be B's time at x. If `p ≤ r`, both run the same way and meet only if `p = q`. Otherwise they are head on over L = p - r tracks, and meet if 0 ≤ p - q ≤ 2L, at half of p + q.

## Writing The Solution

Read the input, call `meetings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-trains-first-meeting-on-tr-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: saying yes whenever the routes cross.

**Cut two paths to their common part, then think on a straight line.**

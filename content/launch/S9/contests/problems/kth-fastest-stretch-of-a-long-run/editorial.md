## Problem

**Find the k-th smallest pace among all stretches of consecutive laps.**

```text
Input    Output
3 2      0.225000
100 30
100 20
100 25
```

The six stretches have paces 0.2, 0.225, 0.25, 0.25, 0.25 and 0.3, so the second is 0.225.

## Understand The Problem

- Pace is total time over total length, not the average of lap paces.
- There are about 50 million stretches at the largest size.
- Equal paces are counted separately, so k points to one value.

> **Note:** The count of stretches with pace at most x only grows as x grows, so x can be bisected.

## Coming Up With The Solution

### Example 1: two laps of very different lengths

Take laps of 10 metres in 9 seconds and 90 metres in 9 seconds. The lap paces are 0.9 and 0.1. The pace of both together is 18 / 100 = 0.18, not the average 0.5. For a guess x = 0.2 the values t - x d are 7 and -9, with prefix sums 0, 7, -2. The pairs with a later sum not above an earlier one are two, so two stretches have pace at most 0.2.

**Why this example?** It shows why the ratio must be rewritten as a sum before counting.

### Brute force

Compute every stretch's pace and sort them all. That is about 50 million numbers, too slow and too large.

### Optimal

A stretch has pace at most x exactly when its sum of t - x d is at most 0. With prefix sums Q that means Q[j] <= Q[i] for i < j. Merge sort counts such pairs in O(n log n). Bisect x between 0 and 1001 about 32 times and return the smallest x whose count reaches k.

## Writing The Solution

Read the input, call `kthPace`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-fastest-stretch-of-a-long-run]]

The time complexity is O(n log n · 32) and the extra space is O(n).

Common mistake: Averaging lap paces, or storing the prefix sums in float.

**To rank ratios, guess the ratio and turn each comparison into a sum.**

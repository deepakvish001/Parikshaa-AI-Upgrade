## Problem

**Add, over all pairs of runners, the number of full laps between them.**

```text
Input              Output
4 400              12
1800 100 950 950
```

The sorted distances 100, 950, 950, 1800 give pair values 2, 2, 4, 0, 2 and 2, which add to 12.

## Understand The Problem

- Only the difference of two distances matters.
- A part of a lap is thrown away for each pair separately.
- With one runner the answer is 0.

> **Note:** Rounding down the difference is not the same as subtracting the two rounded values.

## Coming Up With The Solution

### Example 1: a pair where the farther runner has the smaller leftover

Take L = 10 and distances 9 and 11. Their whole laps are 0 and 1, so the difference is 1. But they are only 2 metres apart, which is 0 laps. The leftover 1 is smaller than 9, so one lap must be taken back.

**Why this example?** It shows exactly when the simple subtraction is wrong.

### Brute force

Add floor(|d[i] - d[j]| / L) over all pairs. With 80000 runners that is about 3.2 billion pairs, too slow.

### Optimal

Write d = q L + r with 0 <= r < L. For a <= b the value is qb - qa, minus 1 when rb < ra. After sorting, the first part is seen * q minus the sum of earlier q. The second part is the number of earlier runners with a strictly larger remainder, which a Fenwick tree over compressed remainders counts.

## Writing The Solution

Read the input, call `totalLaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:full-laps-between-every-pair-o-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Counting equal remainders as inversions, or letting seen * q overflow 32 bits.

**A floor of a difference is a difference of floors with one correction.**

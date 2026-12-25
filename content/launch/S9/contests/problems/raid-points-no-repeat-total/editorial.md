## Problem

**Build n targets from 1 to k with total s and no two equal neighbours, or say -1.**

```text
Input    Output
5 4 12   2 4 1 4 1
```

The smallest sheet is 1 2 1 2 1 with total 7. Five more points are needed: both 2s go up to 4, then the first 1 goes up by 1.

## Understand The Problem

- Neighbours must differ, so a sheet cannot be all 1s. The smallest total is n plus n/2 rounded down.
- Changing every x to k + 1 - x keeps neighbours different and turns total s into n(k+1) - s.
- With k = 1 only a single raid works.

> **Note:** The mirror also gives the largest total: n(k+1) minus the smallest one.

## Coming Up With The Solution

### Example 1: raising the sheet step by step

Take n = 4, k = 3, s = 8. Start with 1 2 1 2, total 6. Raise the second raid to 3 and the fourth to 3: total 8, sheet 1 3 1 3.

**Why this example?** The raised places are never next to each other, so neighbours stay different.

### Brute force

Try every target in every place with backtracking. There are far too many sheets for 50000 raids.

### Optimal

Start from 1 2 1 2. First raise the 2s as far as k; their neighbours are 1s. Then raise the 1s as far as k - 1; their neighbours are now k. Every total from the smallest up to at least the middle appears on the way. For a total above the middle, build n(k+1) - s and mirror it.

## Writing The Solution

Read the input, call `buildSheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:raid-points-no-repeat-total-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: raising the 1s up to k as well, which puts two k's side by side.

**Build from the smallest form, and use the mirror for the other half.**

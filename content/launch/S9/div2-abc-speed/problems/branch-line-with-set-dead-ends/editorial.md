## Problem

**Join n stations into one network with exactly L dead ends and longest ride D, or say it cannot be done.**

```text
Input   Output
7 4 3   1 2
        2 3
        3 4
        4 5
        3 6
        6 7
```

Stations 1 to 5 form a line of 4 tracks. Stations 6 and 7 form one branch at station 3.

## Understand The Problem

- `n - 1` tracks that connect everything make a tree, so there is one route between any two stations.
- A dead end has exactly one track.
- The longest ride counts tracks, not stations.

> **Note:** With D = 1 only two stations are possible.

## Coming Up With The Solution

### Example 1: an odd longest ride

Take n = 9, D = 3, L = 5. The line 1-2-3-4 uses 4 stations and leaves 5. Each branch at station 2 may have 3 // 2 = 1 station. Only 3 branches are allowed for 5 stations, so print -1. With L = 7 there are 5 branches of 1 station each.

**Why this example?** The branch length limit, not only the count, decides.

### Brute force

Try every tree on n stations. There are n to the power n - 2 of them.

### Optimal

Every plan contains a ride of D tracks, so build that line first. The other n - D - 1 stations hang as branches. A branch from the middle station may be at most D // 2 long, or a longer ride appears. Each branch adds exactly one dead end, so there are L - 2 branches. Each needs at least one station. So a plan exists exactly when L - 2 ≤ n - D - 1 ≤ (L - 2) · (D // 2). Share the stations evenly between the branches.

## Writing The Solution

Read the input, call `buildLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:branch-line-with-set-dead-ends-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a branch be half of D rounded up. For odd D two branch ends become D + 1 apart.

**Fix the longest path first, then place everything else.**

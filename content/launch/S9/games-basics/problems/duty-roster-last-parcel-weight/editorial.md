## Problem

**For each target, find the fewest roster changes that force the last parcel to weigh at least the target.**

```text
Input            Output
5 4              0 1 3 -1
40 10 30 50 20
HLLL
10 30 50 60
```

Sorted weights are 10 20 30 40 50 and there is one H, so 20 stays. Target 30 has two lighter parcels, so one more H is needed.

## Understand The Problem

- The roster fixes who removes at each step.
- Changes only turn `L` into `H`, so there can never be more than `n - 1` H letters.
- A target above the largest weight is impossible.

> **Note:** The game looks like it needs a search over sets. A threshold removes all of that.

## Coming Up With The Solution

### Example 1: one target, two kinds of parcel

Take weights 2, 9, 9, 4 and target 9. Two parcels are light. With a roster LLH, H gets one step and L two: L sends a 9 both times and only one light parcel goes. One change gives H two steps, which clear both light parcels.

**Why this example?** It shows that each H step removes one light parcel, wherever it sits in the roster.

### Brute force

Play minimax over the set of remaining parcels for every changed roster. That is exponential and dies near 20 parcels.

### Optimal

Call a parcel heavy if it weighs at least `W`. H always removes a light one and L a heavy one, and neither can do better. So the last parcel is heavy exactly when the number of H letters is at least the number of light parcels, in any order. Sort the weights once, count the light ones by binary search, subtract the H count and never go below zero.

## Writing The Solution

Read the input, call `flipsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:duty-roster-last-parcel-weight-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: assuming the two take turns, or counting parcels equal to the target as light.

**When only a threshold matters, the order of moves often does not.**

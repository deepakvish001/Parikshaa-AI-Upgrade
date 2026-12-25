## Problem

**Find the first turn that lets Ravi force a win, or 0.**

```text
Input   Output
4       1
10 3    0
9 3     0
1 5     3
4 10
```

For 10 parcels with k = 3 the losing sizes are 1, 5, 9. Ravi moves to 9 by lifting 1. A pile of 9 is already a losing size, so it gives 0.

## Understand The Problem

- The loader who lifts the last parcel loses, which is the reverse of the usual game.
- At most one take leads to a losing size.
- The numbers reach 10^18, so a table is impossible.

> **Note:** Build the table for small piles by hand first. The pattern shows within a few rows.

## Coming Up With The Solution

### Example 1: a limit of 4

Take k = 4 and a pile of 13. The losing sizes are 1, 6, 11, 16. Ravi lifts 2 and leaves 11. Whatever Sunil lifts, say x, Ravi then lifts 5 - x and leaves 6, then 1.

**Why this example?** It shows how the answering move keeps the pile on a losing size every time.

### Brute force

Mark each size from 1 upwards: it wins if some take reaches a losing size. That needs one row per parcel, hopeless for 10^18 parcels.

### Optimal

A pile of 1 is losing. From a losing size p, the sizes p + 1 to p + k can all move back to p, so they win. The size p + k + 1 can only reach winning sizes, so it loses. Losing sizes are therefore those with `(n - 1) % (k + 1) == 0`, and from any other size Ravi takes that remainder.

## Writing The Solution

Read the input, call `bestTake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-parcel-goes-in-rain-run]]

The time complexity is O(1) per pile and the extra space is O(1).

Common mistake: using `n % (k + 1)`, the answer for the game where the last parcel wins. Also using floating point for numbers this large.

**Change who wins at the end and the losing sizes shift, so check the smallest pile first.**

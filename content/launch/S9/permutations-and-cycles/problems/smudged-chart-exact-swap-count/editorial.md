## Problem

**For each m, decide whether some filling of the zeros can be sorted with exactly m swaps.**

```text
Input         Output
6 3           0 1 1
2 1 0 5 0 0
1 2 5
```

One ring is closed and three chains are open. Closing every chain alone gives 4 rings and 2 swaps; joining two of them gives 3 swaps.

## Understand The Problem

- A zero means the entry is unknown.
- The numbers used must be all different.
- A swap must use two different shelves, so it cannot be skipped.

> **Note:** Swaps cannot be wasted one at a time, only in pairs.

## Coming Up With The Solution

### Example 1: two chains

Take 4 shelves with p = 2, 0, 4, 0. There are two chains, 1 to 2 and 3 to 4. Close each alone: two rings, 2 swaps. Join them into one ring: 3 swaps. So 2, 3 and every larger m work, but 1 does not.

**Why this example?** It shows where the parity can be chosen.

### Brute force

Try every filling of the zeros and count the swaps of each. The number of fillings is a factorial.

### Optimal

A full chart with C rings needs n - C swaps, and every swap changes the parity of the permutation, so exactly m works when m ≥ n - C with the same parity. The known entries form closed rings and open chains, and each chain ends in one zero, so there are z chains. Closing every chain by itself gives the most rings, c + z, and the fewest swaps. If z ≥ 2, joining two chains gives one ring less, which is one swap more with the other parity. So every m from n - c - z works. With z ≤ 1 the filling is forced, and only the same parity works.

## Writing The Solution

Read the input, call `canFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-chart-exact-swap-count-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: forgetting the parity, or demanding it when two chains are open.

**Two open chains give you a free choice of parity.**

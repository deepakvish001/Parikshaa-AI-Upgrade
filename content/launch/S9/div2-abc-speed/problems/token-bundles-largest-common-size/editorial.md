## Problem

**Split S tokens into k bundles of at most M so that the common divisor of all sizes is as large as possible.**

```text
Input     Output
40 3 18   8
          16 16 8
```

40 = 8 · 5. Five packs of 8 go into three bundles of at most 2 packs each: 2, 2 and 1.

## Understand The Problem

- `S` is used up fully, so the sizes add to `S`.
- `g` divides each size, so it divides `S` too.
- Any split with the best `g` is accepted.

> **Note:** The cap on a bundle in packs is `M // g`, rounded down. This rounding can rule out a large `g`.

## Coming Up With The Solution

### Example 1: a cap that bites

Take S = 24, k = 3, M = 11. g = 12 gives 2 packs for 3 bundles, too few. g = 8 gives 3 packs and room for 1 pack each, so the sizes are 8, 8, 8.

**Why this example?** The largest divisor fails the first test and the next one fits exactly.

### Brute force

Count g down from min(M, S) and take the first that works. That can be 10^12 steps.

### Optimal

Because g divides every bundle, g divides S. S has few divisors, and they come in pairs d and S/d with d at most √S, so about 10^6 loop steps find them all. For a divisor g there are S/g packs. They fit k bundles exactly when k ≤ S/g ≤ k · (M//g). Take the largest such g. Give every bundle S/g ÷ k packs and one extra to the first few. If no divisor works, even g = 1 fails, so print -1.

## Writing The Solution

Read the input, call `splitTokens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-bundles-largest-common-s-run]]

The time complexity is O(√S + k) and the extra space is O(k).

Common mistake: testing only g ≤ M. A bundle holds whole packs, so the real room is k · (M//g).

**A divisor of every part is a divisor of the total.**

## Problem

**Count, over all lengths from l to r, the ways to place k AC coaches with at least d other coaches between any two.**

```text
Input     Output
4         10
2 5 2 1   1
3 3 2 1   34
4 6 3 0   0
3 4 3 2
```

In plan 1 the lengths 2 to 5 give 0, 1, 3 and 6 layouts, and the sum is 10.

## Understand The Problem

- A layout is a length plus the set of AC positions.
- The gap `d` is between neighbouring AC coaches only; nothing is needed at the two ends.
- With `k = 0` every length counts once.

> **Note:** `(k-1)d` can reach 10^10, so it does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: two AC coaches with one coach between

Lengths 3 to 4, k = 2, d = 1. Length 3 has the pair (1,3). Length 4 has (1,3), (1,4) and (2,4). The total is 4. By formula: low = 2, high = 3, and C(4,3) - C(2,3) = 4.

**Why this example?** Every layout can be listed by hand, and the subtraction is visible.

### Brute force

Compute `C(n-(k-1)d, k)` for each length and add. A plan can have 100000 lengths and there are 30000 plans.

### Optimal

Remove `d` compulsory coaches after each AC coach except the last. Any `k` positions out of the `m = n-(k-1)d` that remain give exactly one layout, so there are `C(m, k)`. The lengths make `m` run from `low` to `high`. The column sum of Pascal's triangle gives `C(high+1, k+1) - C(low, k+1)`, where a binomial with a negative top or too small a top is 0. Precompute factorials and inverse factorials up to 200005, because `high` can be `r + d` when `k = 0`.

## Writing The Solution

Read the input, call `layouts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ac-coaches-apart-any-length-run]]

The time complexity is O(R + q), R is the largest r plus d and the extra space is O(R).

Common mistake: subtracting `C(low+1, k+1)`. That throws away the length `l` itself.

**A sum of binomials with the same bottom is one difference of binomials.**

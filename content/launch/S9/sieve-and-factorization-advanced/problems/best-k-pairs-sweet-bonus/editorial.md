## Problem

**Add up the K largest gcds over all pairs of halwais.**

```text
Input   Output
3 2     5
4 6 9
```

The three pairs have gcd 2, 1 and 3. With K = 2 the pairs with 3 and 2 are paid, so the total is 5.

## Understand The Problem

- A pair is two different halwais, even if their numbers are equal.
- K can be close to 5 billion, so it needs 64 bits.
- The total is at most about 5 · 10^14.

> **Note:** All that matters is how many pairs have each gcd value, not which pairs they are.

## Coming Up With The Solution

### Example 1: one value, counted only once

Take 6, 12 and 18. For d = 12 and d = 18 there is one multiple, so no pair. For d = 6 all three are multiples: 3 pairs, and nothing larger was counted. For d = 3 there are again 3 pairs, but all were counted at 6, so exactly 0.

**Why this example?** It shows why the larger multiples must be subtracted.

### Brute force

Take the gcd of each pair and count the values. That is about 5 billion gcds.

### Optimal

For a fixed `d`, count the numbers that `d` divides, `c`. The `c(c−1)/2` pairs among them have a gcd that is `d`, `2d`, `3d` and so on. Work from the largest `d` downwards, so the exact counts of the larger multiples are ready; subtract them. Then take `min(K, exact)` pairs worth `d` each and reduce `K`.

## Writing The Solution

Read the input, call `topSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-k-pairs-sweet-bonus-run]]

The time complexity is O(n + A log A) and the extra space is O(A).

Common mistake: forgetting the subtraction, so that one pair is paid many times.

**Count pairs by "multiple of d" first, then subtract to get "exactly d".**

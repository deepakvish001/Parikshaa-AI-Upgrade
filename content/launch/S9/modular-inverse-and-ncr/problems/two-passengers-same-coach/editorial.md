## Problem

**For each block, find the probability that two different passengers picked from it share a coach.**

```text
Input     Output
4 4       866666673
3 1 0 2   500000004
1 4       1
1 2       -1
4 4
3 3
```

Block 1 to 4 holds coaches 3, 1, 0, 2: 6 passengers, 15 pairs. Coach 1 gives 3 pairs and coach 4 gives 1, so the answer is 4/15, printed as 866666673.

## Understand The Problem

- The draw picks two different people, not the same person twice.
- Every pair in the block has the same chance, so the probability is good pairs over all pairs.
- A block with 0 or 1 passengers has no pair and prints -1.

> **Note:** The block holds at most 50000000 passengers, which is less than the modulus, so the denominator is never 0 modulo p.

## Coming Up With The Solution

### Example 1: two coaches

Coaches 2 and 3. All pairs are 10. Coach pairs are 1 and 3, so 4 good pairs and the answer is 2/5. With the formula: T = 5 and S = 13, and (13 - 5) / 20 = 2/5.

**Why this example?** It is small enough to list every pair, and it checks the formula.

### Brute force

Walk over the block for each draw and add the pairs. That is up to 50000 steps for each of 50000 draws.

### Optimal

A coach of size `x` gives `x(x-1)/2` good pairs, and the block gives `T(T-1)/2` pairs. The halves cancel, so the answer is `(S - T) / (T(T-1))`, where `S` is the sum of `x * x`. Prefix sums of `x` and `x * x` give `T` and `S` at once. Multiply `S - T` by the inverse of `T(T-1)`.

## Writing The Solution

Read the input, call `sameCoach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-passengers-same-coach-run]]

The time complexity is O(n + q log p) and the extra space is O(n).

Common mistake: computing `T * (T - 1)` in a 32-bit integer. `T` can be 50 million, so the product needs 64 bits.

**A probability modulo p is good count times the inverse of total count.**

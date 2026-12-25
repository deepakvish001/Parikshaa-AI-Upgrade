## Problem

**For each visitor, count the stalls in her range that share exactly one prime with her number.**

```text
Input     Output
4 2       3
6 5 4 7   1
1 4 10
1 2 30
```

For x = 10 the codes 6, 5 and 4 each share one prime, 2 or 5, and 7 shares none, so the answer is 3.

## Understand The Problem

- Only which primes divide a number matters, not how many times.
- A code of 1 shares nothing.
- The stalls never change, so lists of positions can be built once.

> **Note:** A number up to 100000 has at most 6 different primes, because 2 · 3 · 5 · 7 · 11 · 13 is already 30030.

## Coming Up With The Solution

### Example 1: a stall sharing two primes

Take x = 6 and codes 12, 4, 9. The products are 2, 3 with weight 1 and 6 with weight −2. Product 2 counts 12 and 4, product 3 counts 12 and 9, product 6 counts 12. The total is 2 + 2 − 2 = 2: the codes 4 and 9.

**Why this example?** The stall that shares two primes is added twice and removed twice.

### Brute force

Check every stall of every range with a gcd. That is up to 2.5 billion gcds.

### Optimal

For every product `d` of different primes, keep the sorted positions of the stalls whose code `d` divides. Each stall joins at most 63 lists. For a visitor, take every such `d > 1` of `x`, with `j` primes, count its positions inside `[l, r]` by two binary searches, and add them with weight `(−1)^(j+1) · j`. A stall sharing `k` primes is then counted `Σ (−1)^(j+1) · j · C(k, j)` times, which is 1 for `k = 1` and 0 for every other `k`.

## Writing The Solution

Read the input, call `countOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stalls-sharing-exactly-one-pri-run]]

The time complexity is O(A log log A + n · 2^w + q · 2^w · log n), w ≤ 6 and the extra space is O(A + n · 2^w).

Common mistake: using weight 1 for every product, which counts stalls sharing at least one prime.

**Change the weights of inclusion-exclusion to count "exactly one" instead of "at least one".**

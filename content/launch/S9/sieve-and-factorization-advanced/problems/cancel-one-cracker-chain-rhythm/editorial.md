## Problem

**Find the chain whose removal divides the LCM by the most, and that factor.**

```text
Input   Output
3       3 5
4 6 5
```

The LCM of 4, 6 and 5 is 60. Removing 5 leaves 12, which is 5 times smaller, more than any other removal.

## Understand The Problem

- `a_i` is the period of chain `i`, numbered from 1.
- The printed value is `T / T'`, not the LCM itself.
- The value is 1 when the removed chain was not needed.

> **Note:** The LCM itself can be far too large for any normal number type. The ratio is small.

## Coming Up With The Solution

### Example 1: three powers of two and a three

Take 8, 4, 2 and 3. For prime 2 the largest power is 8 and the second is 4. For prime 3 they are 3 and 1. Chain 1 gives 8 / 4 = 2 and chain 4 gives 3. So chain 4 is cancelled.

**Why this example?** The biggest period is not the best choice, because another chain still covers most of its power.

### Brute force

Compute the LCM of the other chains for every chain. That is about `n^2` steps on enormous numbers.

### Optimal

The LCM takes each prime's largest power over all chains. Removing chain `x` lowers a prime only if `x` alone holds that largest power, and it then falls to the second largest. So store both powers per prime, with 1 meaning absent. If two chains hold the largest, both values equal it and the ratio is 1. For each chain multiply `first / second` over the primes where its power equals `first`. The product divides `x`, so it fits in an `int`. A smallest prime factor sieve lists the powers quickly.

## Writing The Solution

Read the input, call `dropOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cancel-one-cracker-chain-rhyth-run]]

The time complexity is O(V log log V + n log V) and the extra space is O(V).

Common mistake: forgetting the second largest power, or letting equal largest powers count as if only one chain had them.

**For "remove one and recompute a maximum", keep the best two.**

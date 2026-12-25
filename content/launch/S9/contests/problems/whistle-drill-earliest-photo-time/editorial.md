## Problem

**Find the first number of whistles after which the letters on the spots match the photo.**

```text
Input       Output
5           5
2 1 4 5 3
abcde
badec
```

Spots 1 and 2 need an odd count. Spots 3, 4, 5 need 2 more than a multiple of 3. The first such count is 5.

## Understand The Problem

- The spots split into loops, and athletes never leave their loop.
- After `k` whistles a loop's word is rotated by `k` places.
- A word can look the same after a shorter rotation than the loop length.

> **Note:** Every loop must be right for the same `k`, so this is a set of remainder conditions.

## Coming Up With The Solution

### Example 1: a word that repeats inside its loop

Take one loop of 4 spots with word `abab` and photo `baba`, and another loop of 3 spots with word `xyz` and photo `zxy`. The first loop is right for every odd `k`, so its step is 2. The second needs `k = 1, 4, 7`. The first odd one is 1.

**Why this example?** The step of the first loop is 2 and not 4. Using 4 here would look for the wrong counts.

### Brute force

Blow the whistle one at a time. The loop lengths can be 2, 3, 5, 7 and many more primes, so the answer has dozens of digits.

### Optimal

For each loop write the start letters and the photo letters in loop order. The good `k` are the places where the start word appears in the doubled photo word; prefix function finds the first one and the period. Merge conditions one by one: you have all good `k` as `K + x·M`. Try `x` from 0 below the new period. If none works, print -1. Else move `K`, and multiply `M` by period divided by gcd(M, period).

## Writing The Solution

Read the input, call `earliestWhistle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:whistle-drill-earliest-photo-t-run]]

The time complexity is O(n · D), D is the number of digits of the answer and the extra space is O(n).

Common mistake: multiplying `M` by the full period. Periods such as 4 and 6 share a factor, and then good counts are skipped.

**Cycles give remainders, and merging remainders needs care with shared factors and big numbers.**

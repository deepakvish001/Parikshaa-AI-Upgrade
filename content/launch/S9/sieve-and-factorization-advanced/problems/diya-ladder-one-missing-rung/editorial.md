## Problem

**Find the longest ladder of diyas where each step multiplies by one prime, except at most one step that multiplies by two primes.**

```text
Input       Output
4           3
60 3 12 2
```

The diyas 2, 12 and 60 form a ladder: 12 is 2 times 6, which is two primes, and 60 is 12 times one prime. No ladder of four exists.

## Understand The Problem

- The order in the input does not matter, only which numbers are present.
- The two primes of the big step may be the same prime.
- The big step may be used once or not at all.

> **Note:** A ratio of 1 is impossible because all numbers are different, so a ladder always climbs.

## Coming Up With The Solution

### Example 1: powers and one gap

Take the diyas 1, 3, 12, 24. Diya 1 has length 1. Diya 3 is 1 times 3, so both tables hold 2. Diya 12 is 3 times 4, which is two primes, so only the table that allows the big step grows, to 3. Diya 24 is 12 times 2, so that table gives 4.

**Why this example?** It shows that the used-up state must travel upwards after the big step.

### Brute force

Sort the numbers and test every smaller number as the diya below. That is about 5 billion pairs for 100000 diyas.

### Optimal

Below `x` there can only be `x / p` for a prime `p` of `x`, or `x / (p · q)` when the big step is used here. A number up to a million has at most 7 different primes, so this is a tiny list. A smallest prime factor sieve gives the primes fast. Keep `plain[x]` for ladders with no big step and `skip[x]` for ladders with at most one. Fill them from small to large.

## Writing The Solution

Read the input, call `longestLadder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diya-ladder-one-missing-rung-run]]

The time complexity is O(A log log A + n · w^2), w is the number of different primes of a value (at most 7) and the extra space is O(A).

Common mistake: allowing only `p` different from `q`, or forgetting that `skip[x]` also grows from `skip[x / p]`.

**When the steps of a chain are prime factors, look downwards from each number instead of at all pairs.**

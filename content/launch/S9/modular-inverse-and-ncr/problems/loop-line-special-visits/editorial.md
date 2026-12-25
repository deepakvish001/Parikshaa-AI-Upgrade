## Problem

**Count the stops t from L to R at which the train stands at station x.**

```text
Input          Output
4              2
7 3 1 0 3 20   1
7 3 1 1 7 7    5
5 2 0 3 5 30   0
7 0 2 5 1 9
```

For `m = 7`, `a = 3`, `s = 1`, `x = 0`, the good stops are 2, 9, 16 and so on. From 3 to 20 there are two.

## Understand The Problem

- At stop `t` the train is at `(s + a*t) mod m`.
- Both ends `L` and `R` are watched.
- `a = 0` means the train never leaves station `s`.

> **Note:** `m` is often not prime, so Fermat's rule for the inverse does not work here.

## Coming Up With The Solution

### Example 1: a loop with a common factor

m = 8, a = 6, s = 0, x = 4. g = 2 divides 4. Divide: 3t = 2 modulo 4. The inverse of 3 modulo 4 is 3, so t0 = 6 mod 4 = 2. The good stops are 2, 6, 10, 14.

**Why this example?** It has a gcd above 1 and a modulus that is not prime.

### Brute force

Move the train stop by stop until it is back at station `s`, then use the repetition. One round can have 10^9 stops, and there are 10000 questions.

### Optimal

We need `a*t = x - s` modulo `m`. Let `g = gcd(a, m)`. If `g` does not divide `x - s`, the answer is 0. Otherwise divide all three by `g`. Now `a/g` and `m/g` have gcd 1, and extended Euclid gives the inverse. So the first good stop is `t0`, and the rest come every `m/g` stops. The number up to `N` is `(N - t0) / (m/g) + 1` when `N >= t0`, else 0. The answer is that count at `R` minus the count at `L - 1`.

## Writing The Solution

Read the input, call `visits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loop-line-special-visits-run]]

The time complexity is O(q log m) and the extra space is O(1).

Common mistake: letting a negative `N - t0` be divided. C++ and Java round it towards zero and count a stop that does not exist.

**A linear congruence has solutions only when the gcd divides the right side.**

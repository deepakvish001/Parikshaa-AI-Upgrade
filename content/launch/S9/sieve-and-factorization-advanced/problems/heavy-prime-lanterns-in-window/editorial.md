## Problem

**Count the numbers from L to R whose largest prime factor is larger than their square root.**

```text
Input   Output
8 12    2
```

In 8 to 12 only 10, with the prime 5, and 11, itself a prime, pass the test.

## Understand The Problem

- The window is at most `2·10^5` numbers long, though the numbers reach `10^12`.
- Heavy needs a strict `p · p > x`.
- `1` is never heavy.

> **Note:** A number can have at most one prime bigger than its square root, because two of them would multiply to more than the number.

## Coming Up With The Solution

### Example 1: a window near 20

Take 20 to 22. 20 has primes 2 and 5, and 25 > 20, so it is heavy. 21 = 3 · 7 and 49 > 21, heavy. 22 = 2 · 11, heavy. The count is 3.

**Why this example?** In all three the big prime is one of two factors, so being prime is not needed.

### Brute force

Factorize each number by trial division up to its square root. That is `10^6` steps for each of `2·10^5` numbers.

### Optimal

A composite number up to `10^12` always has a prime factor of at most `10^6`. Sieve those primes once. For each prime visit only its multiples inside the window, starting at the first one, note it as the latest prime of that number and divide all its copies out. Primes come in increasing order, so the last noted one is the largest small prime. What remains is 1 or one prime bigger than the sieve limit, and it is then the largest. Compare its square with `x` without overflow: `p > x / p`.

## Writing The Solution

Read the input, call `heavyCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heavy-prime-lanterns-in-window-run]]

The time complexity is O(sqrt(R) + (R − L) log log R) and the extra space is O(sqrt(R) + R − L).

Common mistake: looking only at the leftover. The big prime of a small number can itself be one of the sieving primes, and then nothing is left over.

**A short window of huge numbers needs only the primes up to the square root.**

## Problem

**Find the fewest prime multiplications and divisions that make all trays equal.**

```text
Input     Output
3         4
12 18 8
```

The exponents of 2 are 2, 1, 3 and of 3 are 1, 2, 0. The medians are 2 and 1, so the final number is 12. Each prime costs 2 moves, 4 in all.

## Understand The Problem

- One move changes one tray by one prime factor.
- The final number is free; it need not be in any tray.
- If all trays are equal, the answer is 0.

> **Note:** Multiplying by 6 is not one move, because 6 is not prime. It is two moves.

## Coming Up With The Solution

### Example 1: three small trays

Take trays 5, 25 and 1. Only the prime 5 matters, with exponents 1, 2 and 0. The median is 1. The costs are 0, 1 and 1, so 2 moves in all.

**Why this example?** It shows that a tray without the prime still counts, with exponent 0.

### Brute force

Try each divisor of the LCM as the final number. The LCM of `10^5` numbers is astronomically large.

### Optimal

Write every number as primes. A move changes exactly one exponent of one prime by 1, so the total cost is the sum over primes, and each prime can choose its final exponent alone. For a list of numbers, the sum of distances is smallest at the median. Take the `n` exponents of one prime, where trays without it give 0, and move them to the median. Only primes that appear matter. A smallest prime factor sieve lists the factors quickly, and the lists together have at most `20 n` items.

## Writing The Solution

Read the input, call `minMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:equal-laddoo-trays-prime-moves-run]]

The time complexity is O(V log log V + n log V) and the extra space is O(V + n log V).

Common mistake: taking the median only of the trays that contain the prime.

**When costs add up over primes, solve each exponent on its own.**

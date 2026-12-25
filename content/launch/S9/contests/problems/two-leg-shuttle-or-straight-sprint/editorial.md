## Problem

**Say which is longer, two runs of √a and √b or one run of √c.**

```text
Input     Output
4         SAME
9 16 49   ONE
1 1 5     ONE
3 12 28   TWO
2 3 9
```

In sample 1 the first day is exact, 3 + 4 = 7. The other days differ by clear amounts.

## Understand The Problem

- Only the squares of the lengths are given.
- `SAME` means exactly equal, not nearly equal.
- The three numbers need not form a triangle.

> **Note:** A double keeps about 16 digits. Two lengths near 63000 can differ only in the 20th digit.

## Coming Up With The Solution

### Example 1: the legs 2 and 8

Take a = 2, b = 8, c = 17. Here k = 7. Then 4ab = 64 and k squared = 49. Since 64 is larger, the two runs are longer than the single run.

**Why this example?** The roots are not whole, yet the comparison uses only whole numbers.

### Brute force

Compute the roots with very many digits. It works, but needs big decimal arithmetic for something a few multiplications settle.

### Optimal

Both sides are positive, so squaring keeps the order. That gives 2 times the root of ab against k = c - a - b. A negative k is smaller at once. Otherwise square again and compare 4ab with k squared. The values reach 1.6 times 10^19, so use an unsigned 64-bit type or big integers.

## Writing The Solution

Read the input, call `longerPath`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-leg-shuttle-or-straight-sp-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: squaring when one side is negative.

**Square to remove roots, and check the signs first.**

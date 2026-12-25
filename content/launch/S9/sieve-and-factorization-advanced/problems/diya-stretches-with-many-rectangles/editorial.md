## Problem

**Count the stretches whose product has at least K divisors.**

```text
Input     Output
4 5       4
2 3 4 1
```

With K = 5, the pair 3, 4 gives 12 with 6 divisors, and every stretch that contains it also works. There are 4 such stretches.

## Understand The Problem

- A stretch is a run of neighbouring packets.
- The number of divisors of the product is what is compared with K.
- K can be up to 10^12, and the answer up to about 5 · 10^9.

> **Note:** A packet with 1 changes nothing, but it still makes a different stretch.

## Coming Up With The Solution

### Example 1: the same prime twice

Take 6, 2 with K = 6. The packet 6 alone has 2 · 2 = 4 divisors. Adding 2 makes the exponent of 2 equal to 2, so the count is 4 / 2 · 3 = 6. The stretch of both is grand.

**Why this example?** Multiplying the counts 4 and 2 would give 8, which is wrong.

### Brute force

From every left end, move right and keep the exponents until the count reaches K. When that never happens it takes about 5 billion steps.

### Optimal

A longer stretch has a product that is a multiple of the shorter one, so it has at least as many divisors. So for each right end, the good left ends are a prefix. Move the right end, add the packet's primes, then drop packets from the left while the count is still at least K. The number dropped so far, `left`, is how many grand stretches end here. The count is always below K before adding, so it stays small enough for 64 bits.

## Writing The Solution

Read the input, call `countGrand`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diya-stretches-with-many-recta-run]]

The time complexity is O(A log log A + n log A) and the extra space is O(A + n).

Common mistake: multiplying the divisor counts of single packets, which ignores shared primes.

**If longer is never worse, count with two pointers.**

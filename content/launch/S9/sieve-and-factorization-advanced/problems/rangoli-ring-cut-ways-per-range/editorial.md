## Problem

**For each order, count the divisors of the lcm of the range, modulo 1000000007.**

```text
Input   Output
3 3     6
2 3 4   4
1 3     3
1 2
3 3
```

The lcm of 2, 3, 4 is 12, which has 6 divisors. For 2, 3 it is 6, with 4 divisors, and for 4 alone there are 3.

## Understand The Problem

- The lcm takes each prime with its largest exponent in the range.
- The divisor count is the product of (exponent + 1).
- The answer is taken modulo 1000000007, the lcm itself is never computed.

> **Note:** Taking the answer modulo a prime lets us divide, using modular inverses.

## Coming Up With The Solution

### Example 1: a telescoping product

If the largest exponent of 2 is 3, the powers 2, 4 and 8 are present. Their factors are 2/1, 3/2 and 4/3, and the product is 4, which is exactly 3 + 1. Smaller copies of the same power change nothing, because each power counts once.

**Why this example?** It turns a maximum into a question about distinct items.

### Brute force

For each order, walk the range and keep the largest exponent of every prime. That is up to 2.5 billion steps.

### Optimal

Each stencil has at most 16 prime powers dividing it. Give `p^k` the factor `(k+1)/k`. The answer is the product over the distinct powers found in `[l, r]`. Sort the orders by `r`. When stencil `r` arrives, multiply its factors at position `r` and remove the same powers from where they were before. Then every power sits at its latest position, and the suffix product from `l` is the answer. A Fenwick tree does both jobs.

## Writing The Solution

Read the input, call `ringWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-ring-cut-ways-per-rang-run]]

The time complexity is O(A log log A + (n log A + q) log n) and the extra space is O(A + n + q).

Common mistake: keeping the exponent of the latest stencil instead of the largest.

**A maximum over a range can become "count each level once".**

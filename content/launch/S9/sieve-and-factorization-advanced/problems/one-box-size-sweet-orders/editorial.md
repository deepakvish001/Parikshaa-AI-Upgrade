## Problem

**Choose one box size that makes the total price of all boxes smallest.**

```text
Input   Output
2 2     4 12
4 3
```

For the orders 4 and 3 and printing 2, size 4 needs one box each, costing 2 times 6, which is 12. That is the cheapest, so the answer is 4 12.

## Understand The Problem

- `c` is the fixed part of one box, and `k` also adds to its price.
- Each order is rounded up on its own.
- Sizes above the largest order only make each box dearer.

> **Note:** A small size needs many cheap boxes, a large size a few dear ones. The cost does not move in one direction, so binary search does not work.

## Coming Up With The Solution

### Example 1: two orders and free printing

Take orders 6 and 2, `c = 0`. Size 1 costs 8. Size 2 needs 3 + 1 = 4 boxes of 2, also 8. Size 3 needs 2 + 1 = 3 boxes of 3, which is 9. The answer is size 1.

**Why this example?** Two sizes tie, so the smaller one must be kept.

### Brute force

For every size up to `M`, the largest order, add the box counts of all `n` orders. That is `5·10^10` divisions.

### Optimal

`a` needs one box, plus one more for each of `k`, `2k`, `3k` and so on that is smaller than `a`. So the total boxes for size `k` is the number of orders above 0, plus those above `k`, plus those above `2k`, and so on. Count orders of each size, then take suffix sums to get the orders above every `x`. For size `k` visit only the multiples of `k`. All sizes together take about `M ln M` steps. Use 64-bit numbers for boxes and cost.

## Writing The Solution

Read the input, call `bestBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-box-size-sweet-orders-run]]

The time complexity is O(n + M log M) and the extra space is O(M).

Common mistake: trying only the order sizes, or searching as if the cost had one valley.

**A sum of floors or ceilings over one divisor can be walked in blocks of its multiples.**

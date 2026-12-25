## Problem

**Order the guests, each family in one unbroken run, so that the total grumble is as small as possible.**

```text
Input   Output
3       36
1 1 3
1 2 1
2 3 6
```

Family 1 needs 3 minutes and gains 4 points a minute; family 2 needs 3 minutes and gains 6. Family 2 goes first: 18, then 12 and 6, in total 36.

## Understand The Problem

- A guest grumbles from minute 0, not from the time her design starts.
- A family cannot be split.
- Both orders, of families and inside a family, are free.

> **Note:** Sorting all guests by t / w would split families, which is not allowed.

## Coming Up With The Solution

### Example 1: an eager guest inside a slow family

Family 1 has guests (1, 9) and (9, 1); family 2 has one guest (2, 6). The family totals are 10 minutes for 10 points, and 2 for 6. So family 2 goes first: 12, then 27 and 12, total 51.

**Why this example?** The single most eager guest is in family 1, yet family 1 still goes second.

### Brute force

Try every order and keep those with families together. Even 12 guests give hundreds of millions of orders.

### Optimal

Take two jobs next to each other, A then B. Swapping them changes the total by tA · wB minus tB · wA, and nothing else moves. So A should be first when tA / wA is the smaller ratio. Two neighbouring families work the same way: moving block B in front of block A shifts every member of B earlier by the time of A, and every member of A later by the time of B. So a family acts as one job with summed t and w. The order inside a family does not change these sums, so it can be chosen on its own, by the same rule.

## Writing The Solution

Read the input, call `leastGrumble`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mehndi-families-sit-together-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: averaging the members' ratios instead of dividing the sums.

**A block that cannot be split is one job with the sum of its times and the sum of its weights.**

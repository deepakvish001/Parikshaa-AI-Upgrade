## Problem

**Choose the order of the houses so that the least starting money is needed.**

```text
Input   Output
4       4
10 -3
5 3
8 -6
2 4
```

After the two filling houses the bag has 11 when 4 was put in, which is enough for both of the others.

## Understand The Problem

- `a` is a condition on arrival, not money that is spent.
- `b` is the only thing that changes the bag.
- `b ≥ −a` means the bag never goes below zero.

> **Note:** The answer can reach about 4·10^13, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: two losing houses

Take (10, -10) and (8, -1). Going to the first one first needs 10, and then 8 more remain to be shown, so 18 in all. Going to (8, -1) first needs only 11. The second house has the larger a + b, which is 7 against 0.

**Why this example?** The house with the larger need does not always come first.

### Brute force

Try all orders. With 40000 houses this is impossible.

### Optimal

Houses with `b ≥ 0` never hurt anyone later, so do them first. Among them take the smallest `a` first, because the bag only grows. For two houses with `b < 0`, visiting x before y needs `max(a_x, a_y − b_x)`. Comparing this with the other order shows that x should go first when `a_x + b_x` is larger. So sort the losing houses by `a + b`, largest first, then walk once and record the largest shortfall.

## Writing The Solution

Read the input, call `smallestFloat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chanda-round-change-in-bag-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the losing houses by `a` or by `b` alone.

**Gains first by low need; losses by high need plus change.**

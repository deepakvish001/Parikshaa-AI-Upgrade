## Problem

**Count the ways to sort the godown in two nights of disjoint pair swaps.**

```text
Input     Output
4         4
2 1 3 4
```

The cycle of length 2 has 2 ways. The two single shelves form two cycles of length 1, which also give 2 ways: both alone, or joined. So 4 plans.

## Understand The Problem

- A night is a set of pairs with no shelf used twice.
- Different first nights are different plans even if the parcels end the same way.
- The answer is taken modulo `1000000007`.

> **Note:** Once the first night is chosen, the second night is fixed, because it must undo what is left.

## Coming Up With The Solution

### Example 1: two cycles of length 2

Two cycles of length 2 give `f(1) = 2` and `f(2) = 2·2 + 2·1·1 = 6`. The six plans are: each cycle alone in 2 × 2 = 4 ways, and the two cycles joined in 2 ways.

**Why this example?** It shows both kinds of choice, a cycle alone and two cycles joined.

### Brute force

List all possible first nights and test whether the second night can finish. The number of nights grows faster than exponentially, so only tiny `n` works.

### Optimal

Call the first night `A`. The second night must be a set of pairs too, and this holds exactly when `A` turns every cycle of the arrangement into a cycle read backwards. So `A` maps a whole cycle onto a cycle of the same length, and doing it twice returns. Either a cycle goes onto itself like a mirror, with `L` mirrors, or two cycles of length `L` swap with each other, with `L` ways to line them up. For `c` cycles of length `L`, look at the last one: alone, `L·f(c-1)`; or joined to one of `c - 1` others, `L·(c-1)·f(c-2)`. Lengths are independent, so multiply.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-nights-of-pair-swaps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting one way, or `L·L` ways, for a joined pair. The first cycle's image of one shelf fixes everything, so there are exactly `L`.

**A choice that must undo itself pairs things up: count the alone case and the paired case.**

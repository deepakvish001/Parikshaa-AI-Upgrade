## Problem

**Find how many picks are made and what the balances are at the end.**

```text
Input    Output
3        2 1 2 1
2 -3 4
```

The running totals of `2 -3 4` are `0 2 -1 3`. The pairs in the wrong order are (0, -1) and (2, -1), so there are 2 picks. The sorted totals `-1 0 2 3` have differences `1 2 1`.

## Understand The Problem

- A counter is picked only when its balance is strictly negative.
- A negative balance means a running total that is lower than the one before it.
- The answer has `n + 1` numbers, and the count of picks can pass 2 billion.

> **Note:** The statement promises that the order of picks does not matter. The running totals show why.

## Coming Up With The Solution

### Example 1: two counters in the red

Take `-2 -1`. The totals are `0 -2 -3`. All 3 pairs are in the wrong order, so there are 3 picks. The sorted totals `-3 -2 0` give the balances `1 2`.

**Why this example?** Fixing one red counter can turn another one red, so counting the red counters at the start is not enough.

### Brute force

Apply the rule again and again. With 70000 counters in the red there are billions of picks or far more, so this never finishes in time.

### Optimal

Write the running totals with a 0 in front. A pick in the middle swaps two neighbouring totals and leaves the others alone. A pick at an end does the same, up to adding one number to all totals, which changes no balance. A pick happens only when the two totals are in the wrong order, so it removes exactly one inversion. It stops when the totals are sorted. So count inversions with a tree of counts or with merge sort, then sort.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:red-counters-settle-their-acco-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving out the total 0 before the first counter. The first counter can be in the red only compared with that 0.

**When an operation changes neighbours in a strange way, check what it does to the running totals.**

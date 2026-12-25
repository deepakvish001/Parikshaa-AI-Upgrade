## Problem

**Cancel one order so that the two-step work ends as early as possible.**

```text
Input   Output
4       10 1
3 6
5 2
1 2
2 2
```

Without order 1, frying takes 1, 2 and 5 minutes and ends at 8, and the last soaking ends at 10.

## Understand The Problem

- Every order is fried first and soaked second.
- Each vessel holds one order at a time.
- The answer is a minute and an order number.

> **Note:** Times are up to 10^9, so the totals need 64-bit integers.

## Coming Up With The Solution

### Example 1: the value of each place

Take the sequence (2, 5), (4, 4), (6, 1). The values are 2 + 10 = 12, 6 + 5 = 11 and 12 + 1 = 13, so it ends at 13. Without (6, 1) the first two values drop by 1, and it ends at 11.

**Why this example?** It shows that removing a later order lowers earlier values by its soak.

### Brute force

Cancel each order and try all sequences of the rest. It is factorial.

### Optimal

For two vessels, put orders with `fry ≤ soak` first by increasing `fry`, then the others by decreasing `soak`; swapping neighbours shows no other sequence is better. In a sequence, let the value of place k be the frying up to k plus the soaking from k. The finish is the largest value. The rule compares only two orders at a time, so it still holds after one order is removed. Removing place k lowers every earlier value by its `soak` and every later value by its `fry`. So keep a suffix maximum and a running prefix maximum.

## Writing The Solution

Read the input, call `bestCancel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jalebi-kadhai-syrup-cancel-one-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cancelling the longest order.

**When removal keeps the sorted sequence, prefix and suffix answers do the rest.**

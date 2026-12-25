## Problem

**Cut the row into at most k groups so that the largest (sum minus maximum) is as small as possible.**

```text
Input       Output
5 2         6
4 2 7 3 5
```

The cut 4 2 7 | 3 5 gives works 6 and 3. No cut into two groups keeps both at 5 or less.

## Understand The Problem

- Groups are made of neighbours.
- The doctor removes one largest value from each group.
- Using more groups never hurts.

> **Note:** The rule is not the plain sum, so balancing sums gives wrong cuts.

## Coming Up With The Solution

### Example 1: large values as free seats

Take 1 1 100 1 1 1 100 with 2 counters. A group with one 100 has work equal to its ones. The cut 1 1 100 | 1 1 1 100 gives 2 and 3, and the cut 1 1 100 1 | 1 1 100 gives 3 and 2. So the answer is 3.

**Why this example?** The largest value of each group is free, which changes where the cuts should go.

### Brute force

A table over groups and cut points costs about n squared times k, far too slow for 100000 donors.

### Optimal

Fix a limit `X`. When a donor joins a group, the sum grows by `t` and the maximum grows by at most `t`, so the work never drops. So take donors into a group as long as the work stays within `X`, then start a new group. This gives the fewest groups. Fewer groups are needed for a larger `X`, so binary search the smallest `X` that needs at most `k`.

## Writing The Solution

Read the input, call `busiestCounter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:donor-counters-doctor-takes-lo-run]]

The time complexity is O(n log S) and the extra space is O(1).

Common mistake: forgetting to reset the maximum when a new group starts.

**If a cost only grows with the length of a part, greedy checking plus binary search works.**

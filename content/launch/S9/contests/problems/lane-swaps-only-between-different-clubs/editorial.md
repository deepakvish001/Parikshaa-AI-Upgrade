## Problem

**Put every athlete into the right lane with the fewest swaps between different clubs.**

```text
Input             Output
8                 8
2 1 4 3 6 5 8 7
1 1 2 2 3 3 4 4
```

There are four 2-cycles, each of one club, so B = 4 and M = 1. That needs 2 joins: (8 - 4) + 4 = 8.

## Understand The Problem

- Following `b` splits the lanes into cycles.
- Without the club rule the answer is n minus the number of cycles.
- A cycle of length 2 or more with a single club is closed.

> **Note:** A swap either splits one cycle into two or joins two cycles into one.

## Coming Up With The Solution

### Example 1: two closed cycles of the same club

Take two pairs of club 1 and one athlete of club 2 already in place. Each closed pair needs a partner of another club, and only the club 2 athlete can help, one pair after the other. So 2 plain swaps grow to 2 + 4 = 6.

**Why this example?** It shows that pairing closed cycles fails when they share a club.

### Brute force

Search all arrangements with breadth first search. It is only possible for about 8 athletes.

### Optimal

A sorted line has n cycles. A closed cycle can only be touched by a swap with an outsider of another club, which joins two cycles and costs one extra split later, so 2 swaps more. One join can serve two closed cycles only if their clubs differ, so at least max(M, ceil(B / 2)) joins are needed. That many are enough, and a cycle with two clubs can always be split down with allowed swaps.

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lane-swaps-only-between-differ-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Charging 1 per closed cycle, or pairing cycles of the same club.

**Count what one operation can fix at best, then check that it can be reached.**

## Problem

**Find the largest number of pairs of opposite tickets, using each ticket once.**

```text
Input   Output
5       2
3 8
8 3
5 6
6 5
2 9
```

The tickets 3 to 8 and 8 to 3 form a set. So do 5 to 6 and 6 to 5. The ticket 2 to 9 has no partner, so the answer is 2.

## Understand The Problem

- A ticket is a direction, so `A` to `B` and `B` to `A` are different.
- A set needs one ticket of each direction.
- A ticket used once cannot be used again.

> **Note:** Different routes never help each other. On one route, the number of sets is the smaller of the two direction counts.

## Coming Up With The Solution

### Example 1: unequal directions

Take tickets 1 to 2, 1 to 2, 2 to 1, 1 to 2. The first two wait. The third finds a waiting ticket from 1 to 2, so sets becomes 1. The fourth finds nothing from 2 to 1 and waits. The answer is 1.

**Why this example?** Three tickets go one way and only one comes back. A count of all opposite pairs would say 3.

### Brute force

For each unused ticket, scan the later tickets for an opposite one. With 50000 tickets this is about a billion checks.

### Optimal

A map stores how many tickets of each direction are waiting. When a ticket arrives, look up the reversed direction. If its count is above zero, reduce it and add one set. Otherwise add this ticket to its own direction. Taking a partner at once is safe, because all waiting tickets of one direction are alike.

## Writing The Solution

Read the input, call `returnSets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:opposite-tickets-clipped-into-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding the whole count of the opposite direction. That counts one ticket in many sets.

**To pair opposites, count who is waiting and use each one once.**

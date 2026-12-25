## Problem

**Choose athletes with the largest total points such that each can get one of their two prizes.**

```text
Input    Output
5 4      110
50 1 2
40 1 2
30 1 2
20 3 3
10 3 3
```

In sample 1 three athletes share prizes 1 and 2, so the weakest of them, with 30, is left out. The total is 50 + 40 + 20 = 110.

## Understand The Problem

- Each athlete is an edge between prizes `a` and `b`; `a = b` is a loop.
- Serving a set of athletes means giving every edge one of its own ends, all different.
- This is possible exactly when every connected group has at most as many edges as nodes.

> **Note:** A group with fewer edges than nodes is a tree and still has a free prize. A group with equal numbers is full: it has one cycle, and every prize in it is taken.

## Coming Up With The Solution

### Example 1: a chain that closes on itself

Prizes 1, 2, 3 and athletes (7, 1-2), (6, 2-3), (5, 3-1), (4, 1-2). The first two join all three prizes into an open group. The third closes a cycle, so the group becomes full. The fourth is inside a full group and is refused. The total is 18.

**Why this example?** It shows that a cycle is allowed once: a plain spanning forest would refuse the third athlete too.

### Brute force

Try every set of prizes given out while adding athletes one by one. This doubles with each prize, so it stops near 20 prizes.

### Optimal

The sets of athletes that can be served behave like independent sets, so taking the most points first is safe: whenever a set can grow, it can. For each athlete find the groups of both prizes. Same group: accept only if not full, then mark it full. Different groups: accept unless both are full, merge them, and the result is full if either was.

## Writing The Solution

Read the input, call `bestPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:prize-day-two-wishes-most-poin-run]]

The time complexity is O(n log n) and the extra space is O(n + m).

Common mistake: merging two full groups. Together they have as many edges as nodes already, so one more athlete cannot fit.

**Two choices per person means a graph, and a component can carry at most one cycle.**

## Problem

**Choose vendors and give each a different one of their two spots, for the largest total fee.**

```text
Input    Output
4 5      30
1 2 10
2 3 9
1 3 8
1 2 7
3 4 3
```

The vendors with fees 10, 9 and 8 form a triangle on three spots, which fills them. Fee 7 cannot fit, and fee 3 uses the fourth spot.

## Understand The Problem

- A vendor is an edge between two spots; `u = v` is a loop.
- A seating gives every chosen edge its own end point.
- You may move earlier vendors while adding new ones.

> **Note:** Because vendors can be moved, fixing each one on a spot at once loses money.

## Coming Up With The Solution

### Example 1: a chain that shifts

Vendors (1,2,9) and (1,1,5) on two spots. Seating the first on spot 1 blocks the second. Moving the first to spot 2 takes both, for 14.

**Why this example?** The simple greedy is right on most random inputs and fails only when such a shift is needed.

### Brute force

Try each vendor on neither or either of the spots, with a memo over taken spots. It is the judge of truth for ten spots.

### Optimal

A set of edges can be seated exactly when every component has no more edges than nodes. These sets allow a greedy choice by value. So sort by fee. Join components with a union-find and store whether each has a cycle. Refuse an edge inside a component that has one, and refuse to join two components that both have one.

## Writing The Solution

Read the input, call `bestFees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stall-licences-two-spot-choice-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: forgetting to pass the cycle flag to the new root.

**"One of two slots" is a graph in which each component may hold one cycle.**

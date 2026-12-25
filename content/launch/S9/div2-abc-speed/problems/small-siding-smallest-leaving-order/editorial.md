## Problem

**Send the wagons out in the smallest possible order through a siding with c places.**

```text
Input       Output
5 2         3 1 4 2 5
3 5 1 4 2
```

With c = 2, wagon 1 is out of reach at first, so 3 leaves. Then 5 is parked and 1 passes.

## Understand The Problem

- The siding is a stack of size at most `c`.
- A wagon can pass straight through, but it needs a free place for a moment.
- The order is a permutation of the wagons.

> **Note:** A larger c never makes the answer worse.

## Coming Up With The Solution

### Example 1: a full siding

c = 2, line 2 3 1. Wagons 2 and 3 are reachable, so 2 leaves. Now 3 and 1 are reachable, so park 3 and send 1, then 3. The order is 2 1 3.

**Why this example?** The place freed by wagon 2 lets the window grow to reach 1.

### Brute force

Try all ways of mixing pushes and pulls. Their number grows like 4^n.

### Optimal

Fix the order greedily, smallest first. With s wagons inside, the next one out is the top of the siding or one of the next c - s wagons of the line. Take the smallest. If it is in the line, push the wagons before it and send it out. The window of reachable wagons has a left end that only moves forward, and its right end also never moves back. So a deque holds the minimum, and every wagon enters and leaves it once.

## Writing The Solution

Read the input, call `leavingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:small-siding-smallest-leaving-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using a window of c wagons even though some places are taken.

**Ask what can come next, take the smallest, and keep that set in a structure.**

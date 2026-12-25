## Problem

**Count the winning starting shelves and find the smallest winning push from shelf 1.**

```text
Input   Output
6       3 -1
1 2
2 3
2 2
1 2
2 4
1 1
```

Shelves 5 and 6 cannot move. Shelves 2, 3 and 4 can push to one of them. Shelf 1 can only push to 2 or 3, which win, so it loses.

## Understand The Problem

- A push always goes forward, so the game must end.
- Each shelf has its own window.
- Shelves past `n` do not exist, even if the window covers them.

> **Note:** A shelf wins when at least one push lands on a losing shelf, and loses when every push lands on a winning one.

## Coming Up With The Solution

### Example 1: a short aisle

Take 4 shelves with windows 2 to 3, 1 to 1, 1 to 1 and 1 to 1. Shelf 4 loses, shelf 3 wins, shelf 2 loses. Shelf 1 may push to 3 or 4, and 4 is losing, so shelf 1 wins with push 4.

**Why this example?** The winning push is not the nearest shelf of the window.

### Brute force

Mark from the end and test every shelf of each window. With long windows this is about n * n / 2 steps.

### Optimal

Fill from shelf n down. Keep `near[i]`, the first losing shelf at or after `i`: it is `i` itself if shelf `i` loses, else `near[i + 1]`. Shelf `i` wins exactly when `near[i + lo]` is at most `n` and at most `i + hi`, and that shelf is also its smallest winning push.

## Writing The Solution

Read the input, call `trolleyGame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-relay-with-reach-limit-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: leaving out the end of the window, or checking only its two ends.

**To ask whether a window holds a losing position, remember the next one.**

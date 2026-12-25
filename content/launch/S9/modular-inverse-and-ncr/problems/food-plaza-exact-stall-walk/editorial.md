## Problem

**Count the walks from `(0, 0)` to `(A, B)` that step on exactly `t` plaza tiles, modulo `1000000007`.**

```text
Input     Output
3 3       8
1 1 2 2
2
```

The plaza is the middle 2 by 2 block of a 3 by 3 floor. Of all 20 walks, 2 avoid it, 2 pass one tile, and 8 pass exactly two.

## Understand The Problem

- The plaza is a full rectangle strictly inside the floor.
- `t` counts tiles, so entering and leaving on one tile gives `t = 1`.
- `t = 0` asks for walks that never enter.

> **Note:** A monotone walk cannot come back into a rectangle after leaving, so its stalls form one unbroken run.

## Coming Up With The Solution

### Example 1: one stall in the middle

Take `A = B = 3` with a single stall at `(1, 1)` and `t = 1`. The walks into `(1, 1)` number 2. From there to `(3, 3)` there are 6 walks. So 12 walks pass the stall, and the other 8 avoid it.

**Why this example?** With one tile, entering and leaving are the same place, so the idea of one entry is easy to see.

### Brute force

Keep, for every tile, a count of walks for each number of stalls. With 10^5 by 10^5 tiles that is 10^10 tiles, far too many.

### Optimal

Every walk that meets the plaza has one first stall, on the left side coming from the left, or on the bottom side coming from below. From an entry, the `t`-th stall is `t - 1` steps away. To have exactly `t`, the walk must then step out: up from the top edge or right from the right edge. Each of these two edges holds at most one tile at that distance. Multiply ways in, ways inside and ways after the step out. For `t = 0`, subtract from all walks those that enter.

## Writing The Solution

Read the input, call `countWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:food-plaza-exact-stall-walk-run]]

The time complexity is O(A + B + log MOD) and the extra space is O(A + B).

Common mistake: counting walks that only reach the `t`-th stall. They may continue inside and pass more.

**Count by the first way in and the step out.**

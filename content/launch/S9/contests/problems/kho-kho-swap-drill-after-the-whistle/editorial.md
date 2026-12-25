## Problem

**For each question find the player's place after t seconds and how often he stood still.**

```text
Input   Output
5 4     3 1
1 7     1 0
4 3     1 1
5 5     2 2
2 10
```

With 5 places, player 1 walks right for four seconds, waits at place 5 in the fifth and is at place 3 after seven seconds. So the line is `3 1`.

## Understand The Problem

- `p` names the player by the place where he stood before the first whistle.
- A player changes place only when he has a partner, and the partner depends on whether the second is odd or even.
- `t` can be 10^18, so the second number of the answer can be that large too.

> **Note:** The player never turns in the middle of the line. Once he starts moving one way, the next pair always carries him on.

## Coming Up With The Solution

### Example 1: a line of 4 players

Take `n = 4` and follow the player from place 3. At second 1 he goes to 4. At second 2 he has no partner and stays. Then he goes 3, 2, 1, waits one second at 1, and walks right again. The whole round takes 8 seconds.

**Why this example?** It shows both ends and both waits, so the circle of `2n` steps is visible.

### Brute force

Simulate every second. One question needs `t` steps and `t` is up to 10^18, so even one question never finishes.

### Optimal

A player from an odd place starts to the right and is `p-1` steps into the circle. A player from an even place starts to the left and is `2n-p` steps in. Add `t` and take the result modulo `2n`. A step below `n` means place `step+1`, else place `2n-step`. He waits exactly when he arrives at a multiple of `n`, so count the multiples of `n` between start and end.

## Writing The Solution

Read the input, call `drillSpot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-swap-drill-after-the-w-run]]

The time complexity is O(1) for each question and the extra space is O(1).

Common mistake: using `t // n` for the waits, which ignores where the player started.

**A walk that turns back at the ends is a plain walk on a circle.**

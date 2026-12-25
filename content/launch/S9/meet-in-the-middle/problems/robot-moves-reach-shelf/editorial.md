## Problem

**Count the direction lists that bring the robot exactly to `(X, Y)`.**

```text
Input   Output
3 2 0   4
2 1 1
```

The move of length 2 must go east, and the two short moves cancel in one of four ways.

## Understand The Problem

- All moves are used, and their order is fixed.
- There are four choices per move, so `4^30` plans in all.
- The answer can be as large as about `10^18`, so use 64-bit numbers.

> **Note:** Coordinates pass 32 bits too.

## Coming Up With The Solution

### Example 1: two moves seen on the diagonals

Take moves 3 and 1 and the shelf `(2, 1)`. Then `x + y = 3` and `x - y = 1`. The signs for `x + y` are chosen from 3 and 1, and only +3 +1 = 4 or +3 -1 = 2 or their negatives are possible, never 3. So there are 0 plans. For the shelf `(3, 1)` we need `x + y = 4` (one way) and `x - y = 2` (one way), so 1 plan: east 3, then north 1.

**Why this example?** It shows that each diagonal has its own signs and the two counts simply multiply.

### Brute force

Try all four directions for each move. That is `4^30`, about `10^18` plans.

### Optimal

Look at `u = x + y` and `v = x - y`. East adds `+d` to both, west adds `-d` to both, north adds `+d` to `u` and `-d` to `v`, and south does the opposite. So the four directions are exactly the four pairs of signs. The signs for `u` and for `v` are free of each other. To count signs with total `T`, note that the chosen plus moves must add to `(S + T) / 2`, where `S` is the sum of all lengths. This must be a whole number between 0 and `S`. Count such subsets from two halves of 15 moves, then multiply the two counts.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:robot-moves-reach-shelf-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: Splitting into halves and storing points `(x, y)` with all `4^15` entries, or forgetting the parity check.

**When a choice moves two coordinates, try to find two new coordinates that move independently.**

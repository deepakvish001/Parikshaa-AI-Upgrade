## Problem

**Find the fewest new pieces that let the moves make all counts equal.**

```text
Input     Output
4         0
3 0 1 0
```

The total is 4, so each defender must end with 1. The weighted sum of the differences is 2 - 2 + 0 - 4 = -4, which is 0 mod 4, so no piece is needed.

## Understand The Problem

- Moves keep the total, so the total must be a multiple of n.
- A move of defender i changes the weighted sum by (i-1) + (i+1) - 2i = 0, and by a multiple of n at the ends.
- New pieces change both the total and the weighted sum.

> **Note:** A move in the other direction is not needed: letting everyone else move once has the same effect.

## Coming Up With The Solution

### Example 1: the right total is not enough

Take 3 defenders with 2 1 0. Everyone needs 1. The weighted sum of the differences is 1·1 + 2·0 + 3·(-1) = -2, not 0 mod 3. So new pieces are needed, and they must come in a multiple of 3: the answer is 3.

**Why this example?** It shows the second condition, which the total cannot see.

### Brute force

Try every way of handing out 0, 1, 2, ... pieces and test each circle. The number of ways explodes at once.

### Optimal

If the total is not a multiple of n, add k = n - total mod n pieces; with at least one piece the places can be picked so the weighted sum is right, so the answer is k. Otherwise check the weighted sum. If it is 0, the answer is 0. If not, the next total that works is n larger, and n pieces can fix any remainder.

## Writing The Solution

Read the input, call `fewestAdded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:level-the-chalk-circle-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking only that the total is divisible by n.

**Under moves, look for a quantity that never changes, with positions as weights.**

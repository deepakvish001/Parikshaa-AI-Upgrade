## Problem

**Count the first moves after which the player who moved still wins.**

```text
Input     Output
4 3       4
5 2 4 4
```

The remainders of 5, 2, 4 and 4 when divided by 4 are 1, 2, 0 and 0, with xor 3. The strips need remainders 2, 1, 3 and 3, and all can get there, so there are 4 winning moves.

## Understand The Problem

- A move removes 1 to `k` tablets from one strip.
- The player with no move loses.
- Two moves differ if the strip or the number differs.

> **Note:** One strip loses exactly when its size is a multiple of k + 1, because you can always complete a block of k + 1.

## Coming Up With The Solution

### Example 1: a move that raises the remainder

Take k = 3 and strips 5, 2 and 4. Remainders are 1, 2 and 0 with xor 3. Strip 4 needs remainder 3. Removing 1 tablet leaves 3, so it works although 3 is bigger than 0.

**Why this example?** It shows that the new remainder may be larger than the old one, which plain Nim never allows.

### Brute force

Solve every position by trying all moves. The number of positions is far too large for real limits.

### Optimal

Each strip is worth its remainder mod k + 1, and the strips combine by xor. If the total xor is 0, the answer is 0. Otherwise strip i must get remainder want = now xor total. If want is smaller than now, remove the difference. If want is larger but at most k, it needs a jump into the block below, which needs the strip to have more than k tablets. Each strip gives at most one move.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:interns-strips-winning-first-m-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: counting only the strips where the wanted remainder is smaller than the current one.

**In a game of repeating blocks, check the move that crosses a block border.**

## Problem

**Make all players know the same moves at the smallest cost.**

```text
Input      Output
4 2        6
15 3 1 9
```

Move 0 needs nothing. Moves 1, 2 and 3 cost 2 each, so the answer is 6.

## Understand The Problem

- Teaching costs 1 for one player and one move.
- Dropping a move costs p once.
- A move nobody knows costs nothing.

> **Note:** No action touches two moves at once.

## Coming Up With The Solution

### Example 1: five players, one move

Five players, p = 3, and only one of them knows move 4. Teaching needs 4, dropping needs 3, so drop it for 3. If four of them knew it, teaching the last one for 1 would win.

**Why this example?** It shows that the choice depends on how many know the move.

### Brute force

Try every final set of moves. With 30 moves there are about a billion sets.

### Optimal

Treat each of the 30 bits alone. Count the players c who have it. If c is 0, nothing to do. Otherwise the end is either "all have it", cost n - c, or "none has it", cost p. Add the smaller one.

## Writing The Solution

Read the input, call `minEffort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-one-playbook-moves-run]]

The time complexity is O(30 · n) and the extra space is O(1).

Common mistake: paying p for every player who loses the move. It is paid once.

**When actions never mix bits, solve one bit and add.**

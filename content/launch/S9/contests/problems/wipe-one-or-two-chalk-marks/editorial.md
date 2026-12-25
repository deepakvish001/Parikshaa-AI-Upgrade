## Problem

**Count the first moves after which the first player wins.**

```text
Input   Output
3       1
3 1 4
```

The mats have 2, 1 and 1 marks. Wiping both marks of the first mat leaves two equal mats, which the second player cannot turn into a win. Every other move fails.

## Understand The Problem

- Only the number of marks on a mat matters, not the number itself.
- The game is a sum of separate games, one for each mat.
- A move on a mat with p marks can be chosen in p ways for one mark and p(p-1)/2 ways for two marks.

> **Note:** A winning first move is one that leaves a position where the player to move loses.

## Coming Up With The Solution

### Example 1: find the values

Take mats with 2 and 0 marks. Values are 2 and 0, so X = 2. The first mat must get value 0: wipe both marks, 1 way. Wiping one mark gives value 1, which does not help.

**Why this example?** It shows that the number of marks wiped is forced by the value needed.

### Brute force

Search the whole game tree and test every first move. With 100000 mats of up to 29 marks this is impossible.

### Optimal

A mat with p marks can go to p-1 or p-2 marks. Filling a table gives the Grundy values 0, 1, 2, 0, 1, 2, ..., so the value is p mod 3. Let X be the xor of all values. If X is 0, the answer is 0. Else a mat of value g must move to g xor X. That is possible by one mark if (p-1) mod 3 matches, giving p moves, or by two marks if (p-2) mod 3 matches, giving p(p-1)/2 moves.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wipe-one-or-two-chalk-marks-run]]

The time complexity is O(n · 30) and the extra space is O(n).

Common mistake: taking the number of marks as the Grundy value, as if any number of marks could be wiped.

**Compute the Grundy values of one part by hand, find the period, then xor.**

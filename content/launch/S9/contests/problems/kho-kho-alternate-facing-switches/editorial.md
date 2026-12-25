## Problem

**Make the row alternate with as few swaps of places k apart as possible.**

```text
Input   Output
5 1     1
RRLLR
```

The target RLRLR needs the R on place 2 to move to place 3, one switch. LRLRL needs only two R's, but there are three.

## Understand The Problem

- A switch of two equal letters does nothing.
- There are only two alternating rows.
- A letter keeps the remainder of its place by k.

> **Note:** With an even k, a whole group sits on places of one parity, so nothing useful can move.

## Coming Up With The Solution

### Example 1: a step of 3

Take LRLRLR... wanted, with n = 6, k = 3, row LRRRLL. Groups: places 1 and 4 hold L, R; places 2 and 5 hold R, L; places 3 and 6 hold R, L. Target LRLRLR needs L, R; R, L; L, R. Only the third group differs, so 1 switch.

**Why this example?** It shows that each group is solved by itself.

### Brute force

Search all rows reachable by switches. There are exponentially many.

### Optimal

Split the places by remainder modulo k. Inside one group, a switch is a swap of neighbours. So the group must have as many R's as the target, and the cost is found by walking along it: add the absolute difference between R's seen and R's wanted after each place. Try both targets and take the smaller valid cost.

## Writing The Solution

Read the input, call `minSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-alternate-facing-switc-run]]

The time complexity is O(n + k) and the extra space is O(k).

Common mistake: checking only that the total number of R's is right, not each group.

**First find what a move can never change.**

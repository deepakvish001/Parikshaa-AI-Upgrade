## Problem

**For each pile and last batch size, find the smallest allowed batch that wins.**

```text
Input   Output
2 4     1
1 2     2
2 0     -1
2 1     -1
3 0
4 1
```

A pile of 1 wins by taking 1. From a pile of 2, taking 1 leaves 1 parcel that is banned for the other courier, so it wins.

## Understand The Problem

- `last` removes one batch from the choices, and only for this turn.
- After taking `s`, the other courier faces the pile `y` with `s` banned.
- `last` may be `0`, or a number that is not a size at all.

> **Note:** Two states with the same pile can have different winners, so a plain win table is not enough.

## Coming Up With The Solution

### Example 1: one extra state in action

Take sizes 1 and 3. A pile of 1 has one winning batch, 1. So from a pile of 2, taking 1 gives the other courier 1 parcel with 1 banned: he loses. From a pile of 4, taking 3 leaves 1 with 3 banned, so the other courier still takes 1 and wins.

**Why this example?** It shows that the same pile is good or bad depending on what was just taken.

### Brute force

Fill a table over (pile, last) and try all batches in each cell. That is about n * m * m, or 180 million, which is too slow in Python.

### Optimal

State (y, s) is losing when y has no winning batch except possibly s itself. To decide that for any s, two winning batches are enough: if there are two, at least one is not s. So for every pile keep the smallest and the second smallest winning batch, and stop scanning after the second. A query returns the first unless it equals `last`, else the second.

## Writing The Solution

Read the input, call `bestBatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:batch-sizes-no-repeat-turns-run]]

The time complexity is O(n * m + q) and the extra space is O(n).

Common mistake: keeping one winning batch, or building the table without the rule.

**When one move is banned, remember the best two.**

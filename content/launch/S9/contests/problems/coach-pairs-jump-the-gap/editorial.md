## Problem

**Count the windows of s that can be turned into t.**

```text
Input           Output
0110110110110   4
1100
```

In sample 1 every window that reads `0110` can become `1100` by one jump of the pair.

## Understand The Problem

- Moves stay inside the window.
- A move keeps the number of players and of empty spots.
- A single player alone never moves past an empty spot.

> **Note:** Cut a window at its empty spots. You get runs of players, some maybe empty. A jump moves exactly two players from one run to its neighbour.

## Coming Up With The Solution

### Example 1: a row with two empty spots

Take the target 1010111. Its runs have sizes 1, 1 and 3, all odd. The word 1110101 has runs 3, 1, 1, also all odd, so it works: pairs can jump left or right until the sizes match.

**Why this example?** It shows that only odd or even matters, not the sizes.

### Brute force

Reduce every window by itself, or search all moves. At 200000 spots with a target of 100000 this is billions of steps.

### Optimal

Two windows match when they have the same number of empty spots and every run has the same parity. The total length then fixes the last run. So search the parities of the inner runs of t among those of s with KMP. For each hit the window may start between two limits, set by the neighbouring empty spots, and only every second start has the right first parity. A target with no empty spot needs a window of players only.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-pairs-jump-the-gap-run]]

The time complexity is O(|s| + |t|) and the extra space is O(|s| + |t|).

Common mistake: forgetting the run before the first empty spot.

**Find what a move cannot change, then compare only that.**

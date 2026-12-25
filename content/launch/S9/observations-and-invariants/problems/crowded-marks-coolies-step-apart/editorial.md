## Problem

**Find the marks that have a coolie when nobody can move any more.**

```text
Input   Output
3       2
0 4     -2 2
3 1     4 6
4 3
```

The crowd of 4 gives the block `-2..2` with 0 empty. The other two crowds give one block `2..6`. They overlap, so all 8 coolies form one block `-2..6` with mark 3 empty.

## Understand The Problem

- A step keeps the number of coolies and the sum of their positions.
- At the end every mark has at most one coolie.
- A run is a longest stretch of used marks.

> **Note:** The moves themselves can be far too many, so we must jump to the end state.

## Coming Up With The Solution

### Example 1: one crowd and then a neighbour

A crowd of 3 at position 0 ends on `-1, 0, 1`. Add a crowd of 2 at position 1. The blocks overlap, so together they have 5 coolies with position sum 2. Now 2 - 10 = -8 gives left end -2 and remainder 2. The block is `-2..3` with mark 1 empty.

**Why this example?** It shows both the merge and where the empty mark sits.

### Brute force

Move pairs one by one. With millions of coolies in one crowd the number of moves is about the cube of that, which is hopeless.

### Optimal

A settled block of `k` coolies covers `k` neighbouring marks, or `k + 1` marks with one empty. So its sum is `k * left + k(k-1)/2 + g` with `0 ≤ g < k`. This gives `left` as a floor division and `g` as the remainder. If `g > 0`, the block ends at `left + k` and the empty mark is `g` before the end. Take crowds from left to right. While the new block overlaps the block on top of the stack, add count and sum and compute again. Blocks that only touch stay apart.

## Writing The Solution

Read the input, call `settleMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crowded-marks-coolies-step-apa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing negative numbers with `/` in C, C++ or Java. It rounds towards zero, but the left end needs the floor.

**When the moves are too many, find what they keep unchanged and build the end state from it.**

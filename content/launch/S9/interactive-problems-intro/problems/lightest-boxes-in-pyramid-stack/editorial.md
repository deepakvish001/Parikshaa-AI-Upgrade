## Problem

**List the `k` smallest weights of a pyramid in which every box is heavier than the box above it, weighing at most `2k - 1` boxes.**

```text
Input                 Output
9 4                   2 3 4 5
2 7 3 8 12 5 4 9 10
```

Box 1 is taken, then box 3, then box 7, then box 6. Box 2 weighs 7, so nothing under it can matter.

## Understand The Problem

- The order holds only along a path from the top.
- Two boxes on different sides may compare either way.
- The limit grows with `k`, not with `n`.

> **Note:** The order of box numbers tells nothing about the order of weights.

## Coming Up With The Solution

### Example 1: a pyramid of seven boxes

Weights 1, 6, 2, 9, 8, 3, 7 and `k = 3`. Weigh box 1 and take it. Weigh boxes 2 and 3: the lighter is box 3 with 2, take it. Weigh boxes 6 and 7. The candidates are 6, 3 and 7, so take 3. The answer is 1 2 3, after five weighings.

**Why this example?** It shows an old candidate waiting while the search goes down the other side.

### Brute force

Weigh all `n` boxes and sort. That is up to 70000 weighings even when `k` is tiny.

### Optimal

A box cannot be taken before the box above it, because that one is lighter. So the next lightest box is always directly under a taken box. Call these the candidates and keep them in a min-heap. Pop the smallest, add its weight to the answer, then weigh and push its two children. Stop before weighing under the `k`-th box. The top costs one weighing and each of the first `k - 1` taken boxes at most two, so `2k - 1` in all.

## Writing The Solution

Read the input, call `lightestBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lightest-boxes-in-pyramid-stac-run]]

The time complexity is O(k log k) and the extra space is O(k).

Common mistake: going down only from the box just taken, and losing an older candidate that is lighter.

**In a heap-ordered tree the next smallest is always on the border of what you already have.**

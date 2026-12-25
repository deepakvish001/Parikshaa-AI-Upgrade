## Problem

**Join all pieces into one string so that the last join ends as early as possible.**

```text
Input      Output
4 3 5      25
1 2 4 20
```

The pieces ready at 1 and 2 are joined first and are ready at 7. That piece joins the ones of 4 and 20, and the join ends at 25.

## Understand The Problem

- A join starts only when all its pieces are ready.
- It takes `d` minutes for 2 pieces and for `k` pieces alike.
- Different joins can run at the same time.

> **Note:** One volunteer is never the limit; only the order of grouping matters.

## Coming Up With The Solution

### Example 1: a small join at the end is wasteful

k = 3, d = 10, pieces ready at 1, 2, 3, 4. Full joins first give 13, then a pair ends at 23. A pair first gives 12, then a full join ends at 22.

**Why this example?** Both plans use two joins, and only the place of the small one differs.

### Brute force

Try every possible first group and repeat. The number of ways grows faster than any power of 2.

### Optimal

Think of the joins as a tree: a piece that passes through h joins finishes no earlier than its ready minute plus h · d. Early pieces should sit deep and late pieces near the top, so the earliest pieces are grouped first; swapping an early deep piece with a late shallow one never helps. A full tree wastes no place. If there is a gap of unused places, it should be deepest, which means the very first join takes fewer pieces. Every join of k pieces removes k − 1 from the count, so the first join takes (n − 1) mod (k − 1) + 1 pieces, or k if that is 1. A min-heap gives the earliest pieces each time.

## Writing The Solution

Read the input, call `earliestMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fairy-light-pieces-joined-toge-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking k pieces whenever possible and leaving the small join for the end.

**When merging up to k at a time, put the one short merge first.**

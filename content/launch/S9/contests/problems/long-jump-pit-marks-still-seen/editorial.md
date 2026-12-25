## Problem

**For every jump, count the cells of its mark that no later jump covers.**

```text
Input     Output
4 4       0 4 3 4
3 1 5 8
```

The first mark, cells 3 to 6, is eaten from the left by the second jump and from the right by the third, so nothing is left.

## Understand The Problem

- Only later jumps can hide a mark.
- All marks have the same length `w`.
- The positions are up to a billion, so we cannot paint cells one by one.

> **Note:** Equal length is what makes two neighbours enough.

## Coming Up With The Solution

### Example 1: two later marks on the same side

Let `w` be 5 and the first jump start at 10. Later jumps start at 6 and at 8. The mark from 6 covers up to 10, and the mark from 8 covers up to 12. The one that starts nearer covers everything the farther one covers, so 2 cells stay: 13 and 14.

**Why this example?** It shows that the farther mark on a side adds nothing.

### Brute force

For each jump, cut every later mark out of it. That is about 5 billion pairs for 100000 jumps.

### Optimal

Of the later marks that start before `x`, the nearest one reaches farthest to the right. Of those that start at or after `x`, the nearest begins the covered part. So the visible part runs from `max(x, p + w)` to `min(x + w, s)`, where `p` and `s` are those two starts. Sort all jumps by start, then time, into a linked list. Go through jumps in time order. All jumps still in the list are the current one and later ones, so its neighbours are exactly `p` and `s`. Then remove it.

## Writing The Solution

Read the input, call `visibleCells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:long-jump-pit-marks-still-seen-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: a negative length when the two neighbours overlap.

**When you need neighbours among later items, delete items from a sorted linked list in time order.**

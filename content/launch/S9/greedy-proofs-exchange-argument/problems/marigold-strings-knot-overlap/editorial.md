## Problem

**Find the fewest pieces that form a tied chain from 0 to L.**

```text
Input    Output
3 10 2   3
0 4
2 7
3 10
```

The first piece reaches 4. The next must start at 2 or earlier, so only 2 to 7 will do. After that, 3 to 10 starts early enough and reaches the end.

## Understand The Problem

- A knot needs at least `k` of shared length, not just touching.
- The garland must start at point 0; it may stick out past `L`.
- Pieces cannot be moved or cut.

> **Note:** Sharing k is stronger than touching, so the furthest piece that merely overlaps may not be usable.

## Coming Up With The Solution

### Example 1: a better piece that cannot be tied yet

L = 9 and k = 2, pieces 0 to 3, 1 to 6 and 2 to 9. From reach 3 the next must start at 1 or earlier, giving 6. From 6 the next must start by 4, so 2 to 9 is tied. Three pieces.

**Why this example?** The longest piece starts too late for the first one and has to wait for a later knot.

### Brute force

Search over pairs of pieces that can be tied. That is about 1.6 billion pairs for 40000 pieces.

### Optimal

Let the garland end at R. It starts with R = 0, where the first piece must begin at 0. A piece can be tied next when it starts at R - k or earlier and ends after R. Among all such pieces take the one that ends furthest. Why is this safe? Take any best garland and swap its next piece for this one. It ends no earlier, so every later piece can still be tied, and the count stays the same. As R only grows, R - k only grows too, so one pointer over the pieces sorted by left end is enough.

## Writing The Solution

Read the input, call `fewestPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:marigold-strings-knot-overlap-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: tying every piece that happens to fit, instead of waiting for the one that reaches furthest.

**A rule about overlap only changes which pieces are allowed next; then still take the furthest one.**

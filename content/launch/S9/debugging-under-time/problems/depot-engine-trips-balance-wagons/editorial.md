## Problem

**Find the smallest loaded kilometres needed to give every yard its wagons.**

```text
Input        Output
5 3          14
-7 1 2 4 0
1 2 5
1 3 2
2 4 1
2 5 7
```

The sides below the tracks hold 4 wagons at yard 4, 2 at yard 3, 0 at yard 5 and 5 under yard 2. With `k = 3` the trips are 2, 1, 0 and 2, and the cost is 2 + 2 + 0 + 10 = 14.

## Understand The Problem

- `extra[i]` above 0 means wagons to give away.
- Yard numbers do not tell which yard is nearer to any other.
- The answer can be far above 2^53, so use 64-bit integers (BigInt in JavaScript).

> **Note:** A tree has one way between two yards, so the number of wagons on each track is forced.

## Coming Up With The Solution

### Example 1: a short line with a shortage

Take `k = 2`, a line 1-2-3 with lengths 4 and 5, and extra 3, 0, -3. From yard 1 the side below track 2-3 is yard 3 with -3, which needs 2 trips of length 5. The side below track 1-2 is -3 too: 2 trips of length 4. Total 18.

**Why this example?** The surplus is negative, so it shows that the size matters and not the direction.

### Brute force

For each track, walk one side and add up its surplus. On a long line this is about 450 million steps.

### Optimal

Root the tree at yard 1 and list the yards in breadth-first order, so a parent comes before its children. Go through the list backwards. Each yard now holds the surplus of its whole branch, which must cross the track above it: `ceil(|s| / k)` trips. Then add `s` to the parent.

## Writing The Solution

Read the input, call `loadedKm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-engine-trips-balance-wag-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rounding the signed value, using recursion on a line of 30000 yards, or looping by yard number instead of by tree order.

**In a tree, each edge is decided by the sum on one side.**

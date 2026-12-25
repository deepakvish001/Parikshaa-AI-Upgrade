## Problem

**Count the tiles of a rectangle that a trolley with two step lengths can reach.**

```text
Input     Output
2         12
3 6 9 6   3
3 3 7 5
```

For steps 3 and 6 the gcd is 3 and the reduced steps 1 and 2 have an odd sum, so all 4 times 3 multiples count: 12. For 3 and 3 the reduced steps are 1 and 1, so only half of the 3 by 2 points count: 3.

## Understand The Problem

- Both step lengths can be used along either direction.
- The yard is endless, so walls never block.
- The shed only limits where you count.

> **Note:** The answer can be near 10^18. It fits in 64 bits, and JavaScript needs `BigInt`.

## Coming Up With The Solution

### Example 1: steps 2 and 6

The gcd is 2, so only even x and y. The reduced steps 1 and 3 are both odd, so (x + y)/2 is even. In a shed with W = 4 and H = 2 the grid points are 3 columns by 2 rows, and half of 6 is 3: (0,0), (2,2) and (4,0).

**Why this example?** Both rules act at once here.

### Brute force

Walk through tiles with real moves. The shed has up to 10^18 tiles.

### Optimal

Every move changes x by a multiple of g, and y too, so both stay multiples of g. Divide everything by g. If a and b are now both odd, a move changes x + y by an even number. These are the only rules: combining moves gives steps like (2a, 0) and (0, 2b), and coprime a and b let you build every point that obeys them. Count the grid of multiples, or half of it rounded up.

## Writing The Solution

Read the input, call `countTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-trolley-reachable-tiles-run]]

The time complexity is O(t · log(max(a, b))) and the extra space is O(1).

Common mistake: checking the parity of `a + b` before dividing by g.

**First divide by the gcd, then look at colours.**

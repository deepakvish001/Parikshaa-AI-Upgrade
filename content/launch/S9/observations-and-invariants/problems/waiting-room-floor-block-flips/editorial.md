## Problem

**After every single-tile change, say whether 2 × 2 flips could make the floor white.**

```text
Input   Output
3 4 4   NNNY
1 1
2 2
1 2
2 1
```

The first three floors have a row or column with an odd number of dark tiles. The fourth has one dark 2 × 2 square, which one flip clears.

## Understand The Problem

- A change turns over one tile, the machine turns over four.
- Changes stay on the floor; the machine is only imagined.
- The floor can be huge, so you cannot store all its tiles.

> **Note:** A floor of one row or one column needs no special code: the rule below already handles it.

## Coming Up With The Solution

### Example 1: a rectangle of four corners

Turn over (1,1), (1,3), (3,3) and (3,1). After the last change rows 1 and 3 have 2 dark tiles, and so do columns 1 and 3. So it is Y, although no two dark tiles touch. Four squares clear it.

**Why this example?** It shows that dark tiles far apart can still be cleared.

### Brute force

Treat each square as a set of 4 tiles and solve the XOR equations by elimination. It needs a row of bits for every square, and there are 10^10 squares.

### Optimal

One flip changes exactly 2 tiles in each row and column it touches, so the parity of every line stays. A clean floor has all lines even, so that is needed. It is also enough: go row by row, left to right, and flip the square whose top-left tile is dark. The last row and column then become white because their parities are even. Keep one bit per row and per column and count the odd bits.

## Writing The Solution

Read the input, call `cleanableAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waiting-room-floor-block-flips-run]]

The time complexity is O(h + w + q) and the extra space is O(h + w + q).

Common mistake: checking only how many tiles are dark.

**Find what every move keeps in each line, then check that it is also enough.**

## Problem

**After many range flips, find the square of the k-th standing cone for each question.**

```text
Input     Output
3 4       2 7 13 -1
2 6
5 9
12 13
1 4 8 9
```

The runs leave blocks 2 to 4, 7 to 9 and 12 to 13. The 4th cone is the first of the second block, square 7.

## Understand The Problem

- A cone stands after an odd number of flips.
- Squares go up to a billion, so no array over squares.
- Each question is separate and changes nothing.

> **Note:** Two equal end points cancel each other on their own.

## Coming Up With The Solution

### Example 1: two overlapping runs

Runs 1 to 4 and 3 to 6. The points are 1, 3, 5, 7. Blocks: squares 1 to 2 and 5 to 6. The 3rd standing cone is square 5.

**Why this example?** It shows that the overlap is flat and the blocks come straight from the sorted points.

### Brute force

Flip square by square and collect the standing ones. The lane can have a billion squares.

### Optimal

The parity of flips changes exactly at each l and at each r + 1. After sorting these 2n points, the parity is odd from point 1 to point 2, from point 3 to point 4, and so on. Store the running number of cones per block. For a question, binary search the first block whose total reaches k and step into it.

## Writing The Solution

Read the input, call `standingCones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-standing-cone-order-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: removing repeated points before pairing them, which breaks the parity.

**For flips, only the parity matters, and parity changes only at the ends.**

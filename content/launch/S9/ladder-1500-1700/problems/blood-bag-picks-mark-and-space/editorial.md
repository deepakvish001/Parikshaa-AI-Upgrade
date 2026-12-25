## Problem

**Count the sets of bags whose total space is at most C and whose marks XOR to T.**

```text
Input     Output
4 7 3     3
2 3 5 4
1 2 3 3
```

Several different sets reach XOR 3, and every one of them is checked against the space limit of 7.

## Understand The Problem

- A pick is a set of bags, so order does not matter.
- Space adds up, but marks are combined with XOR.
- The empty pick has space 0 and XOR 0.

> **Note:** With 36 bags there are about 69 billion picks, but each half has only 262144.

## Coming Up With The Solution

### Example 1: a small split in two halves

Take sizes 2, 3, 4 and 5 with marks 1, 2, 1 and 2, limit 7 and target 3. The first half gives (mark, space): (0,0), (1,2), (2,3), (3,5). The second half gives (0,0), (1,4), (2,5), (3,9). The first pick (0,0) needs mark 3, space at most 7, but 9 is too big. Pick (1,2) needs mark 2 and finds 5, total 7, fine. Pick (2,3) needs mark 1 and finds 4, total 7, fine. Pick (3,5) needs mark 0 and finds 0, fine. The answer is 3.

**Why this example?** It has a match that fails only because of the space.

### Brute force

Decide for each bag whether to take it. That is 2^36 picks, far too many.

### Optimal

Cut the bags into two halves and list all picks of each. A full pick is one pick from each half. Its XOR is `x XOR y`, so `y` must be `T XOR x`. Its space is `s + t`, so `t` must be at most `C − s`. Group the second half by XOR and sort the spaces inside each group. Then each pick of the first half needs one lookup and one binary search, and the positions found are the count. The total work is about 2^18 times 18.

## Writing The Solution

Read the input, call `countPicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blood-bag-picks-mark-and-space-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: using a 32-bit counter for the answer.

**When one half of the choice fixes what the other half must be, search instead of pairing.**

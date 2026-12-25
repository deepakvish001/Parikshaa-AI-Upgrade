## Problem

**Find the trolley's mark after n seconds, when it goes east from even marks and west from odd marks by i·i.**

```text
Input   Output
3       -7
0 6     15
3 3     6
-2 8
```

From mark 0 the positions are 1, -3, -12, 4, 29, -7. From 3 they are 2, 6, 15. From -2 two blocks give 6.

## Understand The Problem

- The direction is decided again every second, from the mark at that moment.
- The step in second i is i·i, so the trolley can go very far in the middle of the walk.
- With n = 0 the answer is x.

> **Note:** A table of the first 12 seconds from mark 0 shows 4 at second 4, then 8 at second 8, then 12 at second 12.

## Coming Up With The Solution

### Example 1: one block from an odd mark

Start at mark 1. Second 1: odd, go west 1 to 0. Second 2: even, go east 4 to 4. Second 3: even, go east 9 to 13. Second 4: odd, go west 16 to -3. The block moved the trolley from 1 to -3, a change of -4.

**Why this example?** It shows the odd case. The same block from an even mark moves by +4.

### Brute force

Walk all n seconds. With n = 10^9 and 10^4 trolleys this is about 10^13 steps.

### Optimal

Call the mark at the start of a block even. The moves are +i², −(i+1)², −(i+2)², +(i+3)², because odd squares flip the parity and even squares keep it. They add to 4 for every i. From an odd mark all signs flip and the sum is −4. The parity after a block is unchanged, so jump `n // 4` blocks and walk the last `n mod 4` seconds.

## Writing The Solution

Read the input, call `trolleyMark`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:luggage-trolley-even-east-run]]

The time complexity is O(1) per trolley and the extra space is O(1).

Common mistake: testing `v % 2 == 1` for odd in C++ or Java, which misses negative odd marks.

**Write small cases in a table; a fixed change every few steps turns a huge walk into one multiplication.**

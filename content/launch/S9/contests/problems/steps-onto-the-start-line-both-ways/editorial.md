## Problem

**Count how many times a runner who moves back and forth arrives at the start line.**

```text
Input         Output
3 100         5
130 -50 240
```

With L = 100 the positions are 0, 130, 80, 320. The three moves reach a multiple of 100 once, once and three times, which is 5.

## Understand The Problem

- Positions can be negative.
- Starting on the line does not beep; arriving does.
- Passing the same spot twice beeps twice.

> **Note:** On an unrolled track, the start line appears at every multiple of L.

## Coming Up With The Solution

### Example 1: a move that stops on the line and a move that leaves it

Take L = 7 and moves 7 and -7. The first goes from 0 to 7 and reaches 7: one beep. The second goes from 7 back to 0 and reaches 0: one more beep, but 7 is not counted again. The total is 2.

**Why this example?** Both ends of a backward move sit on the line, so the ends must be handled with care.

### Brute force

Walk metre by metre and test each position. A single move can be 10^9 metres, so the walk alone is far too slow.

### Optimal

For a forward move from p to q count the multiples in (p, q], which is floor(q/L) - floor(p/L). For a backward move count the multiples in [q, p), which is floor((p-1)/L) - floor((q-1)/L). Add them into a 64-bit total.

## Writing The Solution

Read the input, call `lineTouches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:steps-onto-the-start-line-both-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Using C++ or Java division for negative positions, since it rounds toward zero.

**Count multiples in a half open range, and choose the closed end from the direction.**

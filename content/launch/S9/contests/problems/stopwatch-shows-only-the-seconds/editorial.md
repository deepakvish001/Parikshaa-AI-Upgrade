## Problem

**Recover the total time of a run from a stopwatch that shows only seconds.**

```text
Input         Output
4 30          144
35 12 50 24
```

The displays 35, 12, 50, 24 with laps of at least 30 seconds force the laps 35, 37, 38 and 34, which add up to 144.

## Understand The Problem

- `shown[i]` is the total time so far, with the full minutes thrown away.
- A lap lies from `m` to `m + 59`, which is 60 lengths in a row.
- The total can reach about 10^11, so it needs 64 bits.

> **Note:** Among 60 lengths in a row, every remainder modulo 60 appears exactly once, so each lap is fixed.

## Coming Up With The Solution

### Example 1: three laps that each take more than a minute

Take m = 70 and displays 15, 25, 40. The first lap has remainder 15, and the only length from 70 to 129 with it is 75. The second has remainder 10, so it is 70. The third has remainder 15, so it is 75. The total is 220.

**Why this example?** Every lap is longer than a minute here, so adding one minute or taking the bare difference both give a wrong answer.

### Brute force

For each lap, try every length from m to m + 59 and keep the one that matches the display. It is correct and costs 60 checks per lap, but there is a direct formula.

### Optimal

A lap is m plus some extra from 0 to 59. The extra must be congruent to new - old - m modulo 60. Take that remainder, make it non-negative (in C++ and Java the `%` sign can be negative), add m, and add it to the total.

## Writing The Solution

Read the input, call `totalTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stopwatch-shows-only-the-secon-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Using the bare difference and adding 60 only once, or keeping the total in an `int`.

**A range of 60 lengths and a remainder modulo 60 pick exactly one value.**

## Problem

**Count the stretches that can be made all zero by adding the same number to three neighbours.**

```text
Input       Output
5           3
2 5 5 3 0
```

Coach 5 is already 0. Coaches 1-4 have class totals 5, 5 and 5, so they can be repaired, and so can 1-5.

## Understand The Problem

- A step may add a negative number.
- Both ends of the three coaches must stay inside the stretch.
- The answer can reach about 5·10^9.

> **Note:** Give the positions the classes 0, 1, 2, 0, 1, 2. Any three neighbours hold one of each.

## Coming Up With The Solution

### Example 1: repairing from the left

Take 1, 3, 3, 2. Add -1 to coaches 1-3: 0, 2, 2, 2. Add -2 to coaches 2-4: all zero. The class totals were 1+2 = 3, 3 and 3, which are equal.

**Why this example?** The first coach can only be fixed by one step, so every step is forced. The class totals say at once whether it will work.

### Brute force

Repair every stretch from the left and look at the last two coaches. There are 5·10^9 stretches.

### Optimal

A step adds d to each of the three class totals, so their differences never change. All zero needs equal totals. Equal totals are also enough: the forced steps from the left leave only the last two coaches, and their classes differ from the third, whose total is then zero. With prefix totals, a stretch qualifies when the pair `(S0 − S1, S1 − S2)` is the same before it and at its end. Count equal pairs with a map.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-stretches-emptied-in-thr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the count in 32 bits, or testing only whether the plain sum divides by 3.

**Find what an operation cannot change, then count the segments where it already agrees.**

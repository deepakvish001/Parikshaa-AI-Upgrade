## Problem

**Count how many times the leader of a two runner race changes.**

```text
Input   Output
3 2     1
2 5
2 1
3 4
3 3
4 4
```

The gap goes 4, 2, -1, -1 at the ends of the pieces. It changes sign once from plus to minus and never returns, so Asha led and then Bela.

## Understand The Problem

- A runner's watch is a list of stretches, not of moments.
- Level means nobody leads, so zeros in the gap are skipped.
- The gap can reach about 4 * 10^11.

> **Note:** Between two breakpoints both speeds are fixed, so the gap moves in a straight line.

## Coming Up With The Solution

### Example 1: a change that passes through a level moment

Let the gap at three breakpoints be 6, 0 and -2. Asha leads, then nobody, then Bela. That is one change. With 6, 0 and 3 there is no change, because Asha is still the only one who ever led.

**Why this example?** Both traps sit here: counting the level moment, and forgetting who led before it.

### Brute force

Move second by second and watch the gap. It is easy to trust, but a run can last 4 * 10^8 seconds.

### Optimal

Keep one pointer in each list and the time left in the current stretch. Take the shorter of the two, add step times the speed difference to the gap, and reduce both. When the gap is not zero, compare its sign with the last nonzero sign.

## Writing The Solution

Read the input, call `leadChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-often-the-race-lead-change-run]]

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: Comparing with the previous piece only, which loses changes through a level moment, or using a 32-bit gap.

**With constant speeds between events, you only need to look at the events.**

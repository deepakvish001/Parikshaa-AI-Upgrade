## Problem

**Bring every clerk home with the fewest swaps, and then the fewest rotations of three.**

```text
Input           Output
7               1 1
2 1 4 5 3 6 7
```

The circles have lengths 2, 3, 1 and 1. That makes an odd arrangement, so a swap is needed. It splits the pair into two circles of length 1. The circle of three then takes one rotation. So the answer is 1 1.

## Understand The Problem

- `p[i]` is the clerk now at counter `i`.
- A rotation may use any three counters, not only neighbours.
- One swap less always wins over rotations.

> **Note:** Following counter to clerk to counter splits everything into circles. At home means n circles of length 1.

## Coming Up With The Solution

### Example 1: a circle of four and a circle of two

Take 2 3 4 1 6 5. The circles have lengths 4 and 2, and no circle is odd. The arrangement has 6 - 2 = 4 steps of parity, which is even, so no swap. The number of rotations is (6 - 0) / 2 = 3.

**Why this example?** Two even circles need no swap, although each one alone would.

### Brute force

Search all arrangements with swaps counted first. Even 10 clerks give millions of arrangements.

### Optimal

A rotation equals two swaps, so it keeps the parity of the arrangement. If n minus the number of circles is odd, one swap is needed, and one is enough. At the end there are n odd circles. A rotation raises the number of odd circles by at most 2, so it takes at least half of the missing ones. This is reachable: cut two places off a long odd circle, or join two even ones. The swap should split an even circle into two odd ones, which adds 2. So rotations are (n - odd - 2 * swaps) / 2.

## Writing The Solution

Read the input, call `restoreCounters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clerks-return-to-own-counters-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting all circles, or paying a swap for every even circle.

**Find what a move cannot change, then count how fast it can change the rest.**

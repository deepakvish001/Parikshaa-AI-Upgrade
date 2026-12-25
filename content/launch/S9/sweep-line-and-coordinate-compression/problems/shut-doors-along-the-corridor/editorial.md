## Problem

**Find when each porter reaches the dock, given doors that are shut for one time window each.**

```text
Input     Output
10 2 3    10 15 19
3 5 8
7 14 16
0 3 8
```

In t - x terms, door 1 sends 2 up to 5 to 5, and door 2 sends 7 up to 9 to 9. Start 3 becomes 5 and arrives at 15. Start 8 becomes 9 and arrives at 19.

## Understand The Problem

- The door is shut at minute a and open at minute b.
- A porter who waits is later at every door after it.
- Answers are printed in the order of the porters.

> **Note:** Porters do not affect each other, but doing them one by one costs n times q.

## Coming Up With The Solution

### Example 1: a wait that causes the next wait

Take L = 6, door at 1 shut from 1 to 4, door at 3 shut from 6 to 8, and a start at 0. The porter reaches door 1 at 1, leaves at 4, and reaches door 2 at 6, waits to 8, and arrives at 11. With t - x: 0 jumps to 3, then 3 lies in 3 up to 5 and jumps to 5, and 5 + 6 = 11.

**Why this example?** The first wait is exactly what makes the second door matter.

### Brute force

Walk each porter past each door. That is 900 million steps at the limits.

### Optimal

While walking, t - x does not change. At a door at p, it changes only if it lies from a - p up to b - p, and becomes b - p. So the answer is a chain of such jumps, and final value plus L is the arrival. Take doors from last to first. The fate of the range of door i is the fate of b - p after the later doors: read it, then assign it to the whole range. Only the starts and the values b - p are ever read, so compress them into a segment tree. Stamp each assignment with its step and, when reading a point, take the newest stamp on the path.

## Writing The Solution

Read the input, call `arrivals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shut-doors-along-the-corridor-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n + q).

Common mistake: checking a door with the time that ignores earlier waits.

**Find the quantity that stays still while things move, then the doors become ranges.**

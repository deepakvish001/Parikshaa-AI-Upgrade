## Problem

**Find the smallest line of codes reachable when only neighbours with no common event may swap.**

```text
Input     Output
4         1 6 2 8
6 1 2 8
```

In the line `6 1 2 8`, code 1 can move to the front. Code 2 shares event 1 with code 6, so it stays behind 6.

## Understand The Problem

- A swap changes the order of exactly one pair, and that pair shares no event.
- So two athletes with a common event keep their order for ever.
- Every order that keeps all those pairs can be reached by neighbour swaps.

> **Note:** The task is now to pick the smallest order that keeps some fixed pairs in place.

## Coming Up With The Solution

### Example 1: a code blocked through a higher event

Take codes `6 1 4`. Codes 6 and 4 share event 2, so 4 waits for 6. Codes 1 and 6 share nothing. Codes 6 and 1 are free at the start, so 1 is called. Then 6 is called, which frees 4. The answer is `1 6 4`.

**Why this example?** The lowest events of 6 and 4 differ, yet they still cannot pass each other. Every shared bit counts.

### Brute force

Make every allowed swap and remember every line. The number of lines can grow like n factorial, so it works only for tiny lines.

### Optimal

Linking every pair with a common event is too many links. Inside one event the athletes form a chain, and linking each to the next one in that event is enough. So an athlete has at most 20 links. Now take a topological order: keep the athletes with no unfinished link in a min-heap by code, call the smallest, and free the ones linked after it. The first code is as small as possible, and the same holds for each later place.

## Writing The Solution

Read the input, call `smallestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:throw-call-list-shared-events-run]]

The time complexity is O(20 · n log n) and the extra space is O(20 · n).

Common mistake: sorting stretches of athletes that are free of each other. A small code may walk much further than one stretch.

**When some pairs must keep their order, build few links that imply them all, then take the smallest free item each time.**

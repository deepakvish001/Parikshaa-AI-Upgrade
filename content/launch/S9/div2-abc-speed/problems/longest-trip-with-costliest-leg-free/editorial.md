## Problem

**Find the longest run of legs whose fares, without the largest one, add up to at most b.**

```text
Input     Output
4 5       3
2 3 9 4
```

The fares 2, 3 and 9 add to 14, and with 9 free she pays 5. Adding the leg of fare 4 gives a payment of 9, which is too much.

## Understand The Problem

- Only one leg is free, even when two are equally costly.
- A single leg always costs nothing.
- The trip must be consecutive legs.

> **Note:** The payment never decreases when a trip gets one more leg.

## Coming Up With The Solution

### Example 1: a large fare that leaves

Take fares 9, 2, 2, 2 and b 4. The first three cost 4 with the 9 free. Adding the last 2 costs 6, so the 9 is dropped. Now the trip 2, 2, 2 costs 4 with one 2 free. The length stays 3.

**Why this example?** After the 9 leaves, another fare must become the free one.

### Brute force

From every start, extend the trip and track sum and maximum. With 100000 legs that is 5 billion steps.

### Optimal

Since the payment only grows with more legs, the smallest good left end never moves back as the right end advances. Keep the sum of the window. Keep a queue of positions whose fares fall from front to back: before adding a leg, pop all smaller or equal fares from the back. The front is the maximum. While sum minus maximum is above b, drop the left leg, and pop the front if it was that leg. Each leg enters and leaves once.

## Writing The Solution

Read the input, call `longestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-trip-with-costliest-le-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping one variable for the maximum, which stays large after that leg has left.

**A window that needs its maximum wants a queue of falling values.**

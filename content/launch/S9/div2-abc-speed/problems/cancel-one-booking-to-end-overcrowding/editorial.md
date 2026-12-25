## Problem

**Find the smallest booking whose cancellation ends all overcrowding.**

```text
Input    Output
5 3 10   1
1 4 6
2 5 7
1 2 3
```

The loads on legs 1 to 4 are 9, 13, 13 and 7. Only legs 2 and 3 are over 10, by 3. Bookings 1 and 2 cover them, and booking 1 is smaller.

## Understand The Problem

- A booking rides legs `from` to `to - 1`.
- Cancelling it lowers exactly those legs by its size.
- `0` means nothing to fix, `-1` means it cannot be fixed by one.

> **Note:** The overcrowded legs need not be next to each other.

## Coming Up With The Solution

### Example 1: two crowded places

Seats are 5. Groups of 6 ride legs 1 to 2 and 5 to 6, and a group of 2 rides all six legs. Legs 1, 2, 5 and 6 carry 8. Only the group of 2 reaches both places, but it is smaller than the excess of 3. The answer is -1.

**Why this example?** It shows that reaching every bad leg and being large enough are two separate tests.

### Brute force

Remove each booking and recompute all loads. With 30000 bookings and legs this is far too slow.

### Optimal

A difference array gives every leg load in one pass: add the size at `from`, subtract it at `to`, then take prefix sums. Note the first and last overcrowded leg and the largest excess. A booking is one block of legs, so it covers every bad leg exactly when it covers the first and the last. It fixes them when its size is at least the largest excess. Scan the bookings and keep the smallest one that passes.

## Writing The Solution

Read the input, call `bookingToCancel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cancel-one-booking-to-end-over-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: testing only the most crowded leg, so another crowded leg is left over.

**To cover many points with one interval, only the two outermost points matter.**

## Problem

**Hire and return racks so that all parcels are kept at the smallest total cost.**

```text
Input   Output
3 2 5   24
1 3
5 7
20 21
```

The parcels use racks for 5 days, rent 10. One delivery costs 5. The short gap is worth keeping the rack (4), the long one is not (5). Total 24.

## Understand The Problem

- A rack freed on day t is free for a parcel arriving on day t.
- Days when a rack is used must be paid in any plan.
- An idle gap costs the smaller of its rent and one delivery.

> **Note:** The total can pass 4 * 10^17, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: nested stays

Take R = 1, F = 5 and parcels 0 to 10, 2 to 4 and 7 to 8, then one from 30 to 31. Used days cost 14. Two racks are delivered, 10. The rack freed on day 4 waits 3 days to day 7, cost 3. On day 30 the latest freed rack was freed on day 10, a gap of 20, so a delivery, 5. Total 32.

**Why this example?** It shows both a short gap worth keeping and a long one worth returning.

### Brute force

For every gap between two event days and every number of racks held, keep the best cost, trying every earlier number. With 40000 parcels this is far too slow.

### Optimal

Think of the first rack, the second rack and so on: rack number j is needed while at least j parcels are in. Each gap in its use costs min(gap * R, F), apart from the others. When the count goes down, the highest numbered racks go idle; when it goes up, those same racks are needed first. That is last in, first out. Sweep the days, keep the freed racks on a stack, and price every reuse.

## Writing The Solution

Read the input, call `cheapestRacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hired-racks-keep-or-return-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving a parcel the rack that has been idle longest. It spoils the short gaps.

**Split a changing count into levels, and each level is a simple yes or no for each gap.**

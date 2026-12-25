## Problem

**Count the station pairs whose shorter way around the ring is exactly d metres.**

```text
Input     Output
4 5       1
3 2 6 4
```

The positions are 0, 3, 5 and 11, and the ring is 15 long. Stations at 0 and 5 are 5 apart one way and 10 the other, so they count. No other pair works.

## Understand The Problem

- A station position is the sum of the gaps before it.
- Between two stations there are two ways, and their sum is the ring length.
- The ride is the smaller of the two.

> **Note:** A ride can never be longer than half of the ring.

## Coming Up With The Solution

### Example 1: opposite stations

Take 4 stations with all gaps 1 and d 2. Each station finds the one 2 ahead, so we get 4 finds. But 1 finds 3 and 3 finds 1. So there are only 2 pairs.

**Why this example?** Here d is exactly half the ring, the only case where a pair is seen from both ends.

### Brute force

Check every pair of stations and measure it. With 100000 stations that is about 5 billion pairs.

### Optimal

Put all positions in a set. A pair with ride d has one end from which the other is d metres forward. So for each position p, check whether (p + d) modulo the ring length is a position. If 2d is larger than the ring, no ride can be d, so print 0. If 2d equals it, both ends of a pair find each other, so halve the count.

## Writing The Solution

Read the input, call `exactRidePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-railway-station-pairs-exa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that the other way may be shorter, or counting opposite pairs twice.

**On a circle, look in one direction only and treat the half-way distance by itself.**

## Problem

**Find the fewest trips that level all counters when each trip adds one roll to k different counters.**

```text
Input     Output
3         4
4 3       3
5 1 1 1   -1
3 2
2 2 5
4 2
1 0 0 0
```

In the first station all end at 5, using 4 trips. The second ends at 5 with 3 trips. The third needs 4T − 1 added rolls, which is odd, so two per trip never fits.

## Understand The Problem

- The number of trips is the total number of added rolls divided by k.
- One counter can get at most one roll in one trip.
- Which counters are chosen may change from trip to trip.

> **Note:** Do not pick counters. Ask only whether a final value T can be reached.

## Coming Up With The Solution

### Example 1: two rolls a trip

Counters 0, 2, 3 with k = 2. At T = 3 the needs are 3, 1, 0: total 4 means 2 trips, but the first counter needs 3. At T = 5 the needs are 5, 3, 2: total 10 means 5 trips, and no need is more than 5.

**Why this example?** The total divides correctly at T = 3, yet it fails. Both rules are needed.

### Brute force

Try each T and every choice of counters trip by trip. With large values there are about 10^12 trips.

### Optimal

T is possible when `D = nT − sum` is a multiple of k and each need `T − a[i]` is at most `D / k`; then the rolls can always be spread over the trips. The largest need is `T − smallest`, so the second rule is `T·(n − k) ≥ sum − k·smallest`. Take the lowest T from that and from the largest stock. The first rule repeats with period at most k, so try k values. When n = k, the counters must already be equal.

## Writing The Solution

Read the input, call `minTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-rolls-k-counters-a-trip-run]]

The time complexity is O(n + k) per station and the extra space is O(1) besides the input.

Common mistake: checking only divisibility, or raising T one by one up to 10^12.

**First find what every final state must satisfy, then check that it is also enough.**

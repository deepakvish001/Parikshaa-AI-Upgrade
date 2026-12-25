## Problem

**Buy the fewest rupees of helper minutes so that every rangoli meets its judge.**

```text
Input     Output
3         7
4 5 3 2
5 7 8 3
3 9 1 2
```

In judge order, the first ends at 4. The second would end at 9, so 2 minutes are bought from the first at 3 rupees. The third is 1 minute late and its own minute costs 1 rupee.

## Understand The Problem

- A minute bought for a rangoli helps every judge at or after it.
- No rangoli can get more than `h` bought minutes.
- `-1` when buying all offers still leaves her late.

> **Note:** The rangoli that is late need not be the one you shorten.

## Coming Up With The Solution

### Example 1: an earlier cheap offer

Rangolis (t 10, d 10, c 1, h 6) and (t 10, d 15, c 9, h 9). At the second judge she is 5 minutes late. The first one offers 6 minutes at 1 rupee, so she pays 5.

**Why this example?** Shortening only the late rangoli would cost 45.

### Brute force

Try every number of bought minutes for every rangoli. It grows as (h + 1)^n.

### Optimal

With deadlines, make the rangolis in deadline order; a swap of two neighbours in the wrong order never makes anyone late. Now walk that order and add up the time. When it passes d of the current rangoli, some minutes must be bought from the rangolis done so far, since only those move this finishing time. Any of them saves exactly one minute, for this judge and for every later one. So buy the cheapest first. A heap holds each offer with its price and what is left of it; a partly used offer goes back. If the heap is empty while still late, it cannot be done.

## Writing The Solution

Read the input, call `leastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-judges-paid-helper-min-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: shortening only the rangoli that is currently late.

**When you run late, pay for the cheapest saving you skipped earlier.**

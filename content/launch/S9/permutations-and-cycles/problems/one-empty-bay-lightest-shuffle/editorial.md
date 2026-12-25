## Problem

**Find the smallest total effort to bring every parcel to its labelled shelf using the one empty shelf.**

```text
Input         Output
6             28
2 1 0 5 6 4
5 3 0 4 9 2
```

Both groups of wrong parcels are closed rings, so each needs one extra move of its lightest parcel: 8 + 3 and 15 + 2.

## Understand The Problem

- A label says where the parcel must go.
- The only shelf number missing from the labels must be empty at the end.
- A move always goes into the current gap.

> **Note:** The answer can be about 10^14, so use 64 bits.

## Coming Up With The Solution

### Example 1: one ring

Three parcels of weights 4, 7 and 10 form a ring and the gap is elsewhere. Carry the parcel of weight 4 into the gap. Now the ring has a hole, so 10 and 7 can each go straight home. Carry 4 from the gap to its shelf. The effort is 4 + 10 + 7 + 4 = 25.

**Why this example?** The lightest parcel is carried twice and the others once.

### Brute force

Run a shortest path search over all arrangements of the rack. It is exact but only possible for very small n.

### Optimal

Start at the shelf that must be empty at the end and follow labels until you reach the gap of today. This is a path: filling the gap with the right parcel creates a new gap, and so on, so every parcel moves once. All other wrong parcels lie in closed rings. Inside a ring nobody can move home, because every home is taken. So one parcel must first leave for the gap and come back later, which costs its weight twice. Choose the lightest parcel of that ring. A light parcel of another ring does not help, as moving it does not open this ring.

## Writing The Solution

Read the input, call `leastEffort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-empty-bay-lightest-shuffle-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: paying the extra move for the path too.

**A ring without a gap costs one extra move of its lightest item.**

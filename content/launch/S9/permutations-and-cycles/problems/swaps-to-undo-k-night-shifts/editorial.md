## Problem

**For each k, count the swaps needed to restore the parcels after the shift ran k times.**

```text
Input         Output
6 3           4 2 0
2 3 4 1 6 5
1 2 4
```

The rings of 4 and 2 give 2, then 4, then 6 smaller rings for k = 1, 2 and 4, so the swaps are 4, 2 and 0.

## Understand The Problem

- The shift is the same every night.
- Each question starts again from the evening arrangement.
- An arrangement with C rings needs n - C swaps.

> **Note:** k is up to 10^12, so it must stay in 64 bits.

## Coming Up With The Solution

### Example 1: a ring of six

Take one ring of 6 and k = 4. A parcel jumps 4 places each time: 0, 4, 2, 0. That ring has 3 places, and the other 3 places form a second ring. So there are 2 rings and 4 swaps, and gcd(6, 4) = 2.

**Why this example?** The ring neither stays whole nor goes fully home.

### Brute force

Apply the shift k times and sort by swapping. With k up to 10^12 this never ends.

### Optimal

A swap changes the number of rings by exactly one, and the goal has n rings, so the answer is n minus the number of rings. Applying a ring of length L k times makes each parcel jump k places. It returns after L / gcd(L, k) jumps, so the ring splits into gcd(L, k) rings. Count how many rings have each length. Different lengths add up to at most n, so there are at most about 450 of them. Each question loops over these lengths only, which is fast enough even for 10000 questions.

## Writing The Solution

Read the input, call `swapsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:swaps-to-undo-k-night-shifts-run]]

The time complexity is O(n + q · √n · log n) and the extra space is O(n).

Common mistake: looping over every ring again for every question.

**The k-th power splits a ring of L into gcd(L, k) rings, and equal lengths can be handled together.**

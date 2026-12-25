## Problem

**Find the leftmost first crate that keeps a sure win.**

```text
Input      Output
8 2        5
...#....
```

The gaps of 3 and 4 have numbers 1 and 2, so the total is 3. Cutting the gap of 4 into nothing and 2 gives it number 1, and the total becomes 0.

## Understand The Problem

- A crate stays inside one free stretch.
- After the crate, the two sides of the stretch never meet again.
- The answer is a slot number of the whole shelf.

> **Note:** Grundy numbers let separate games be added with XOR, like the piles of Nim.

## Coming Up With The Solution

### Example 1: one short gap

Take `k = 2`. Lengths 0 and 1 allow no crate, so their number is 0. Length 2 leaves 0 and 0, so its number is 1. Length 3 also leaves 0 and 1 only, so 1. Length 4 can leave 0 and 2 (number 1) or 1 and 1 (number 0), so its number is 2.

**Why this example?** It shows the mex step, where a value is chosen that no move can reach.

### Brute force

Search over all sets of free slots. This doubles with every slot and fails well before 40.

### Optimal

A gap of length L is a game whose moves leave gaps p and L - k - p. Its number is the smallest value not equal to `g[p] XOR g[L-k-p]`. Fill lengths upwards, which is O(n^2). XOR the numbers of all gaps: 0 means -1. Otherwise scan placements left to right and take the first after which the XOR is 0.

## Writing The Solution

Read the input, call `firstCrate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crate-placing-on-broken-shelf-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: keeping only win or lose per length, or forgetting the other gaps.

**Independent parts add with XOR of their Grundy numbers.**

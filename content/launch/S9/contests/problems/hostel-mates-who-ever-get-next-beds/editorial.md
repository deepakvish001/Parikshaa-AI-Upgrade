## Problem

**Count the pairs of wrestlers who are in neighbouring beds on some night.**

```text
Input       Output
5           9
3 4 1 5 2
```

In the chart `3 4 1 5 2` beds 1 and 3 form one cycle, and beds 2, 4, 5 another. Lengths 2 and 3 share no factor, so all 6 mixed pairs meet, and also the 3 pairs inside the longer cycle.

## Understand The Problem

- `p[i]` is the bed of tomorrow for the wrestler who is in bed `i` today.
- A wrestler can be named by the bed of the first night.
- There can be far too many nights to simulate, but at most `n(n-1)/2` pairs, which needs 64 bits.

> **Note:** Each night has `n-1` neighbour pairs, and every one of them is an adjacent pair of beds moved by time. So we only need the histories of those `n-1` pairs.

## Coming Up With The Solution

### Example 1: two cycles of length 4 and 6

Let wrestler `u` be at step 0 of a cycle of length 4 and `v` at step 1 of a cycle of length 6. After `t` nights the steps are `t mod 4` and `(1+t) mod 6`. Their difference modulo 2 stays 1. The pair runs through `lcm(4, 6) = 12` pairs, half of the 24.

**Why this example?** The lengths share a factor, so not every pair of the two cycles is reached, and two classes exist.

### Brute force

Simulate nights until the start returns. That takes the lcm of all cycle lengths nights, which is astronomically large already for lengths 2, 3, 5, 7, 11 and so on.

### Optimal

Find the cycles of `p`, with the step of each bed in its cycle. For beds `x` and `x+1`: if they are in different cycles of lengths `a` and `b`, the class is given by the two cycles and the step difference modulo `g = gcd(a, b)`, and holds `a/g·b` pairs. Inside one cycle of length `L` the difference `d` and `L-d` mean the same unordered pairs, so keep the smaller. The class holds `L` pairs, but `L/2` when `d = L/2`. Add each different class once.

## Writing The Solution

Read the input, call `neighbourPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-mates-who-ever-get-next-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting `d` and `L-d` as two classes, or giving the half-way class the full length.

**When two things move in cycles together, the difference of their steps modulo the gcd never changes.**

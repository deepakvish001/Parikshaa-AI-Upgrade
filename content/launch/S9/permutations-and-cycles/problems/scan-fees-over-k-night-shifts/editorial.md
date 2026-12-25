## Problem

**For every parcel, add up the fees of the shelves it arrives on during k nights.**

```text
Input         Output
5 4           8 9 7 60 60
2 3 1 5 4
1 2 3 10 20
```

Parcels in the ring of three do one full round of 6 and one more arrival. Parcels in the ring of two do two full rounds of 30.

## Understand The Problem

- `p[u]` is the next shelf of a parcel now on shelf `u`.
- The fee is paid on arrival, so the start is not paid at night 0.
- Totals go up to 10^12, so use 64 bits.

> **Note:** `k` can be 10^9, so no solution may simulate the nights.

## Coming Up With The Solution

### Example 1: a ring of four

A ring has fees 2, 5, 1, 4 in order and a parcel starts at the fee 2 shelf. Take k = 10. Two full rounds cost 24. Two nights remain: it arrives on the shelves with fees 5 and 1. The total is 30.

**Why this example?** It splits the answer into the two parts the method computes.

### Brute force

Simulate every night for every parcel. That is n times k, up to 5 · 10^13 steps.

### Optimal

Each parcel stays in its ring of the permutation and repeats after as many nights as the ring is long. So let `rounds = k / size` and `rest = k mod size`. The rounds cost `rounds` times the sum of the ring. The rest are the `rest` shelves right after the start in ring order. Write the ring twice and take prefix sums; then that stretch is one subtraction, even when it passes the end. Each ring is handled once, so the work is linear. Walking the rest shelf by shelf is not enough, because one ring of 50000 makes it quadratic.

## Writing The Solution

Read the input, call `totalFees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scan-fees-over-k-night-shifts-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting the leftover stretch stop at the end of the list.

**In a ring, k steps are full rounds plus one short stretch.**

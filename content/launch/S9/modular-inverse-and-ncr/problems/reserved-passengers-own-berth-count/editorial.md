## Problem

**Count the seatings in which exactly `k` reserved passengers are on their own berth, modulo `1000000007`.**

```text
Input     Output
3 4 3 0   11
```

All three passengers are reserved and none may be right. From 24 seatings we remove those where one chosen passenger is right, add back those with two, and remove those with three. The result is 11.

## Understand The Problem

- `b` is the number of berths, `n` the number of passengers.
- Only passengers `1` to `m` can be "right", on berth with their own number.
- `k` is the exact number of right ones, not a minimum.

> **Note:** Passengers without a reservation and spare berths change the count a lot: a wrong reserved passenger may take any free berth.

## Coming Up With The Solution

### Example 1: two reserved people and one spare berth

Take 2 passengers, both reserved, 3 berths and `k = 0`. There are 6 seatings. Passenger 1 is right in 2 of them, passenger 2 in 2 of them, and both in 1. So 6 - 2 - 2 + 1 = 3 seatings have nobody right.

**Why this example?** The spare berth gives more freedom than the usual case where everyone swaps places, so the usual derangement numbers do not work.

### Brute force

Try every seating and count the right ones. There are `b! / (b-n)!` seatings, which is hopeless beyond about 10 passengers.

### Optimal

Choose the `k` right passengers in `C(m,k)` ways. Among the other `r = m - k` reserved ones, force `i` chosen ones right too. Then `n - k - i` people take distinct berths out of `b - k - i`, which gives `(b-k-i)! / (b-n)!` ways. Inclusion-exclusion says: add this times `C(r,i)` for even `i`, subtract for odd `i`. Factorials and inverse factorials give each term in O(1).

## Writing The Solution

Read the input, call `countSeatings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reserved-passengers-own-berth-run]]

The time complexity is O(b + log MOD) and the extra space is O(b).

Common mistake: using the derangement number of `m - k` people. It assumes the wrong people can only use each other's berths.

**Force some to be right, count the rest freely, and let alternating signs fix the overlap.**

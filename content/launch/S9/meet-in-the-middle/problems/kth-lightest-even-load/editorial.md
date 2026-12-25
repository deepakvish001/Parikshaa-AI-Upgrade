## Problem

**Find the weight of the `k`-th lightest load with an even number of parcels.**

```text
Input     Output
4 4       8
5 1 3 7
```

Four parcels give 8 even loads. Sorted, the fourth weight is 8, and it appears twice.

## Understand The Problem

- The empty load counts and is always first.
- Equal weights from different sets take separate places.
- There can be about 537 million loads, so they cannot be listed.

> **Note:** Only the count of parcels, odd or even, matters for the rule, not the count itself.

## Coming Up With The Solution

### Example 1: a guess for four parcels

Take parcels 2, 9, 4, 6. The first half 2, 9 has even sums 0, 11 and odd sums 2, 9. The second half 4, 6 has even sums 0, 10 and odd sums 4, 6. Guess `x = 10`. Even with even gives 0 and 10, two loads (11 is already too big). Odd with odd gives 2+4, 2+6 and no more, because 9+4 is 13. So 4 loads weigh at most 10. If `k` is 4 or less, the answer is at most 10, else it is larger.

**Why this example?** It shows how one guess is counted without building any full load.

### Brute force

Build every even set and sort the weights. With 30 parcels that is about 537 million numbers.

### Optimal

The number of even loads up to weight `x` never falls when `x` grows. So binary search for the smallest `x` with at least `k` loads. To count, split the parcels in two halves of 15 and keep each half's sums sorted, separately for an even and an odd number of parcels. A load is even exactly when both parts have the same parity. For each parity, walk one list upward and a pointer in the other list downward.

## Writing The Solution

Read the input, call `kthLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-lightest-even-load-run]]

The time complexity is O(2^(n/2) · log S), S is the total weight and the extra space is O(2^(n/2)).

Common mistake: Joining any two halves, or counting equal weights only once.

**To find the k-th of something huge, count how many are at most a guess and search the guess.**

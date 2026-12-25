## Problem

**Find the fewest tag swaps that create a round of exactly `s` shelves.**

```text
Input           Output
7 5             1
2 3 1 5 4 7 6
```

The rounds are 3, 2 and 2. The two largest reach 5 exactly, so one join is enough.

## Understand The Problem

- `p[i]` is the tag of shelf `i`, so the tags split the shelves into rounds.
- A swap of two tags joins two rounds or cuts one.
- Only one round needs exactly `s` shelves.

> **Note:** A cut can make any two sizes, by choosing the right pair of tags.

## Coming Up With The Solution

### Example 1: a case where the largest rounds mislead

Rounds have 5, 4 and 3 shelves, and `s = 7`. The two largest give 9, so two rounds are needed. The set 4 and 3 also has two rounds and gives exactly 7: one swap. With `s = 8` the two-round sums are 9, 8 and 7, and 5 with 3 is exact, so again one swap.

**Why this example?** The largest rounds overshoot, but a different pair of the same size is exact.

### Brute force

Try all swap sequences level by level. There are `n!` tag arrangements, far too many beyond 8 shelves.

### Optimal

Sort round lengths from large to small and let `m` be how many are needed to reach `s`. Joining them takes `m - 1` swaps, and one cut takes one more if they overshoot, so `m` always suffices. After `w` swaps a round can contain parts of at most `w + 1` old rounds, so fewer than `m - 1` swaps never work. With exactly `m - 1` swaps, all of them must be joins of `m` whole rounds, so their sum must be exactly `s`. So check whether at most `m` rounds sum to `s`. Keep `least[v]`, the fewest rounds with sum `v`. Equal lengths are grouped into packs of 1, 2, 4 and so on, which leaves only a few hundred items.

## Writing The Solution

Read the input, call `fewestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-round-of-exactly-s-shelves-run]]

The time complexity is O(n · sqrt(n) · log n) and the extra space is O(n).

Common mistake: checking only whether the `m` largest rounds add up to `s`, or saving a swap with a set that has more than `m` rounds.

**Count which old rounds a swap sequence can touch, then ask when the bound is tight.**

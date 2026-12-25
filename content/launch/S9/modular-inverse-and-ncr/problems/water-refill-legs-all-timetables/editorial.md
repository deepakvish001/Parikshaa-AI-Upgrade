## Problem

**Add up, over all sets of `k` halts, the number of legs longer than `L`, modulo `1000000007`.**

```text
Input     Output
4 3 3     4
0 2 5 9
```

There are four timetables for stations at 0, 2, 5 and 9. A leg needs water only when it is more than 3 km. Counting each timetable gives 4 refills in all.

## Understand The Problem

- `x_i` is the kilometre of station `i`, already sorted.
- A timetable is a set of `k` stations; its legs join neighbouring halts.
- `L` is strict: exactly `L` km needs nothing.

> **Note:** There are far too many timetables to look at. Count per leg instead.

## Coming Up With The Solution

### Example 1: three stations, two halts

Stations at 0, 1 and 10 with `k = 2` and `L = 2`. The legs are 1, 10 and 9 km, one per timetable. Two of them are long, so the answer is 2.

**Why this example?** With two halts every pair of stations is a leg exactly once, which makes the idea of counting pairs visible.

### Brute force

List every set of `k` stations and measure its legs. With `n = 80000` the number of sets has thousands of digits.

### Optimal

Turn the sum around. The pair `i < j` is a leg in `C(n - (j - i) - 1, k - 2)` timetables, because the other halts lie outside the block `i..j`. For a fixed `j`, the far stations are the first `p` of them, and `p` only grows as `j` moves right. The binomials for `i = 0..p-1` form a run, and the run sums to `C(n-1-j+p, k-1) - C(n-1-j, k-1)`. So each `j` costs O(1).

## Writing The Solution

Read the input, call `totalRefills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-refill-legs-all-timetabl-run]]

The time complexity is O(n + log MOD) and the extra space is O(n).

Common mistake: checking only neighbouring stations of the line. A leg may jump over many stations.

**Sum over pairs, not over sets, and let a run of binomials collapse.**

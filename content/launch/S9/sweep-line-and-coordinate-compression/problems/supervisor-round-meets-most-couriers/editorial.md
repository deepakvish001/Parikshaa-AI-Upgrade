## Problem

**Choose the earliest starting minute whose round of d minutes meets the most couriers.**

```text
Input   Output
3 8     3 3
2 5
6 8
10 12
```

With d = 8 the good starts are 0 to 4 for the first courier, 0 to 7 for the second and 3 to 11 for the third. All three ranges share minutes 3 and 4, and the earlier one is 3.

## Understand The Problem

- A courier `l_i r_i` waits from `l_i` to `r_i`.
- `d` is the length of the round.
- The two numbers printed are a count and a starting minute.

> **Note:** The starting minute cannot be negative, even when an earlier start would also meet the couriers.

## Coming Up With The Solution

### Example 1: a short round between two stays

Take d = 3 and stays (5, 6) and (9, 12). The first can be met by starts 3 to 5, the second by starts 7 to 11. No start is in both ranges, so the answer is 1 courier, from the earliest start, 3.

**Why this example?** The ranges come close but do not overlap, so this checks the plus one in `l - d + 1`.

### Brute force

Try 0 and every `l - d + 1` as the start and count the couriers for each. With 40000 couriers that is about 1.6 billion checks.

### Optimal

Turn the question around: fix one courier and list the starts that meet them. They form the range from `l - d + 1` to `r - 1`, cut at 0. The job is now to find the first minute inside the most ranges. Put +1 at each range start and -1 at `r`, sort with -1 first on equal minutes, and keep the first strictly larger count.

## Writing The Solution

Read the input, call `bestRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:supervisor-round-meets-most-co-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: starting the range at `l - d`. That counts a courier who arrives just as the round ends.

**A window meeting intervals becomes a point inside wider intervals.**

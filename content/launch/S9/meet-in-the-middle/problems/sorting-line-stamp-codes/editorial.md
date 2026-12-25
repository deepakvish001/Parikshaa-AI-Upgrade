## Problem

**Count the lever settings that turn code `s` into code `t`.**

```text
Input     Output
4 7 17    2
7 4 1 3
5 4 4 7
```

There are 16 settings of 4 stations. Only two of them end at 17: add, add, mix, mix and add, mix, mix, add.

## Understand The Problem

- The order of stations matters, so this is not a choice of a subset to add up.
- Every station must use exactly one of its two actions.
- Two settings count separately even if they pass through the same codes.

> **Note:** Both actions can be undone, and that is what makes a second search from `t` possible.

## Coming Up With The Solution

### Example 1: two stations from both ends

Take `s = 1`, `t = 6`, `a = 2, 3` and `b = 4, 7`. Forward through station 1 gives 3 (add) or 5 (mix). Backward from 6 through station 2 gives 3 (undo add) or 1 (undo mix). The code 3 appears on both sides once, so there is exactly 1 setting.

**Why this example?** The middle code is the only thing the two halves share.

### Brute force

Run all settings from `s`. With 34 stations that is about 17 billion settings, far too slow.

### Optimal

Cut the line in the middle. The first half can produce at most 131072 codes from `s`. For the second half, start at `t` and undo the stations from last to first: subtract `a_i` modulo `2^30`, or XOR with `b_i`. A setting works exactly when both sides meet at the same middle code. Count, for every backward code, how many forward settings produced it.

## Writing The Solution

Read the input, call `countSettings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sorting-line-stamp-codes-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: Undoing the second half in the wrong order, or keeping only a set of codes and losing how many settings made each one.

**If every step can be undone, search from both ends and meet in the middle.**

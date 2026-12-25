## Problem

**Pick a delay from 0 to D that meets the fewest watches, and the smallest such delay.**

```text
Input       Output
3 12        0 10
2 4 5 6
1 1 1 1
3 5 10 12
```

The chasers block delays 1 to 4, delay 0 alone, and delays 5 to 9. So 10 is the first free delay.

## Understand The Problem

- The runner's whole run is decided by `d`.
- A chaser is one tag or none, however long the meeting lasts.
- Only delays from 0 to `D` are allowed.

> **Note:** Squares and seconds go up to a billion, so nothing can be stored square by square.

## Coming Up With The Solution

### Example 1: two overlapping watches

A chaser with squares 2 to 3 and seconds 5 to 6 blocks delays 2 to 4. A chaser with square 1 and seconds 4 to 6 blocks delays 3 to 5. With D = 8, delay 0 is in neither range, so the answer is 0 tags at delay 0.

**Why this example?** It shows that a block in two directions turns into one simple range of delays.

### Brute force

Try each delay and each chaser. With D near a billion this never finishes.

### Optimal

A tag needs a square x in [l, r] with x + d in [s, e], so d must lie in [s - x, e - x] for some such x. These ranges overlap and join into [s - r, e - l]. Now count how many ranges cover a delay. The count can only drop right after a range ends, so test delay 0 and each e - l + 1 inside 0..D, in sorted order, with two pointers.

## Writing The Solution

Read the input, call `quietStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-quietest-runner-start-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: looking only for a delay with no tag. The answer may be 2 or more.

**Change the variable until each obstacle is one interval.**

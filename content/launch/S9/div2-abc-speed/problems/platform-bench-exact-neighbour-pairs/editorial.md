## Problem

**Write a seating plan with `k` passengers and exactly `p` neighbour pairs, or say it cannot be done.**

```text
Input   Output
7 5 2   1110101
```

With 5 passengers and 2 pairs there are 3 groups. The plan `1110101` has one group of 3 and two of 1, so it has exactly 2 pairs.

## Understand The Problem

- `n` seats, `k` passengers, `p` pairs that must be reached exactly.
- Three people in a row count as 2 pairs.
- Any correct plan is accepted.

> **Note:** A group of `s` people has `s - 1` pairs inside it.

## Coming Up With The Solution

### Example 1: when it does not fit

Take 6 seats, 4 passengers and 0 pairs. Everyone must sit alone, so 4 passengers need 3 empty seats between them, 7 seats in all. The answer is `-1`.

**Why this example?** The number of passengers is fine here, and only the gaps do not fit.

### Brute force

Try every string of `n` zeros and ones. There are 2 to the power `n` of them, hopeless beyond about 20 seats.

### Optimal

Passengers form groups. With `k` people in `b` groups the pairs are `k - b`, so `b = k - p`. A group needs at least one person, so `p` is at most `k - 1`. Between groups there are `b - 1` empty seats, so `k + b - 1` must be at most `n`. Then put `p + 1` people together, add `01` for every other person, and fill the rest with `0`. When `k` is 0, only `p = 0` works.

## Writing The Solution

Read the input, call `seatPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:platform-bench-exact-neighbour-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the case of no passengers, or not checking that the gaps fit.

**First find the exact condition, then build the simplest string that meets it.**

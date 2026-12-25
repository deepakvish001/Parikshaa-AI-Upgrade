## Problem

**Count pairs of passengers from different coaches whose berth numbers differ by exactly d.**

```text
Input   Output
4 2     3
1 10
2 12
1 12
3 10
```

With `d = 2` the matching berths are 10 and 12. The 1st passenger matches the 2nd and 3rd, and the 4th matches the 2nd and 3rd. The 1st and 3rd share a coach, so 3 pairs remain.

## Understand The Problem

- A pair counts once, no matter who is listed first.
- Passengers can have the same coach and berth.
- The count can reach about 6·10^8 here, and a wide type keeps it safe.

> **Note:** When `d = 0`, the values `v - d` and `v + d` are one value.

## Coming Up With The Solution

### Example 1: equal berths

Take `d = 0` and passengers (1, 4), (2, 4), (1, 4). The first finds nobody. The second finds one berth 4 from coach 1: add 1. The third finds two earlier berths 4, one of them in its own coach: add 1. The answer is 2.

**Why this example?** Zero difference and a repeated coach are exactly where the double count and the missing subtraction show.

### Brute force

Compare every pair. With 50000 passengers that is about 1.25 billion comparisons.

### Optimal

Handle passengers one by one. Keep a map from berth number to how many earlier passengers have it, and a second map for each coach and berth. A new passenger with berth `v` looks at `v - d` and `v + d`, only once if they are equal. It adds the count of everyone there and subtracts the count of its own coach.

## Writing The Solution

Read the input, call `friendPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:berth-pairs-across-two-coaches-run]]

The time complexity is O(n) expected and the extra space is O(n).

Common mistake: looking at both `v - d` and `v + d` when `d = 0`, which doubles the answer.

**To exclude a group, count everything and subtract the group.**

## Problem

**Find the longest unbroken time with at least k packers on the floor.**

```text
Input   Output
3 2     7
1 10
3 8
5 14
```

The count is 1 from minute 1, becomes 2 at minute 3, is 3 from 5 to 8, and falls to 1 at minute 10. So the good time is 3 to 10.

## Understand The Problem

- A shift `l_i r_i` covers the time from `l_i` to `r_i`.
- `k` is the number of packers the machine needs.
- The answer is one piece of time, not the sum of all good pieces.

> **Note:** A leaving packer and an incoming one at the same minute cancel each other, so the stretch goes on.

## Coming Up With The Solution

### Example 1: a handover in the middle

Take k = 2 and shifts (0, 10), (2, 5) and (5, 9). The changes are +1 at 0, +1 at 2, 0 at 5, -1 at 9 and -1 at 10. The count is 2 from minute 2 to minute 9 without a break, so the answer is 7.

**Why this example?** At minute 5 one packer leaves and one comes. A careless order of events would split the stretch into 3 and 4.

### Brute force

Cut the time at every start and end and count the packers of each piece by checking all shifts. Join neighbouring good pieces. With 40000 shifts this is about 3 billion checks.

### Optimal

Keep, for every minute that appears, the total change of the count at that minute. Go through these minutes in order and add the change. When the count first reaches `k`, remember the minute as the start. When it falls below `k`, the stretch ends here: compare its length with the best. The count always returns to 0 at the end, so the last stretch is closed too.

## Writing The Solution

Read the input, call `longestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-stretch-with-enough-pa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling the -1 before the +1 of the same minute and checking between them.

**Settle everything that happens at one instant before you judge the state.**

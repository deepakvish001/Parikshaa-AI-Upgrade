## Problem

**Find the smallest whole speed with which the train ends the last section by minute H.**

```text
Input    Output
3 9      4
10 6 4
1 5 4
```

At speed 4 the crossing times are 3, 2 and 1. The train leaves signal 1 at minute 0, signal 2 at minute 5 and signal 3 at minute 8, and ends at 9.

## Understand The Problem

- `d[i]` is the length and `p[i]` is the gap between green minutes of signal `i`.
- The crossing time is `d[i] / v` rounded up.
- `-1` means even the fastest train is late because of the signals.

> **Note:** Waiting happens only before a section, never after the last one.

## Coming Up With The Solution

### Example 1: two sections

Take H = 8, lengths 6 and 5, gaps 1 and 4. At speed 2 the first section takes 3 minutes, the train waits till 4 and then needs 3 minutes, so it ends at 7. At speed 1 it ends at 6 + 2 + 5 = 13. The answer is 2.

**Why this example?** The wait at the second signal hides part of the speed change, which makes a formula hard but a walk easy.

### Brute force

Try speed 1, then 2, and so on. The answer can be near 10^9, and each try walks all 40000 sections, so this is hopeless.

### Optimal

A faster train reaches every signal no later, so it leaves no later. That means: if speed v works, every larger speed works. Binary search between 1 and 10^9, about 30 walks. In a walk, set the time to the next multiple of p, then add the rounded up crossing time. Stop early once the time passes H. If even 10^9 fails, print -1.

## Writing The Solution

Read the input, call `minSpeed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slowest-speed-past-timed-gates-run]]

The time complexity is O(n log D), D is the longest section and the extra space is O(1) besides the input.

Common mistake: storing the time in a 32-bit integer. It can reach about 10^14.

**When a yes answer stays yes for every larger value, search the answer and only check it.**

## Problem

**Count the minutes at which a goods train of length d can start, and find the earliest.**

```text
Input    Output
3 20 3   6 1
14 15
5 8
19 20
```

The blocks close minutes 5-8, 14-15 and 19-20. The open stretches are 1-4, 9-13 and 16-18, of lengths 4, 5 and 3. With `d = 3` they give 2, 3 and 1 starts, so 6 in all, and the first is minute 1.

## Understand The Problem

- Both ends of a block are closed.
- Blocks come unsorted and may lie inside one another.
- An open stretch of length `g ≥ d` holds `g - d + 1` starts.

> **Note:** The day can have 10^9 minutes, so you cannot mark minutes one by one.

## Coming Up With The Solution

### Example 1: a block inside a block

Take `t = 12`, `d = 2` and blocks 3-9 and 4-5. Sorted, the first block moves the open minute to 10. The second one ends at 5, but the open minute stays at 10. The stretches are 1-2 and 10-12, with 1 and 2 starts. The answer is 3 starts, earliest 1.

**Why this example?** It shows the two usual bugs: trusting the last block's end, and forgetting the stretch after the last block.

### Brute force

Try every start minute and compare it with every block. With a day of 10^9 minutes this never finishes.

### Optimal

Sort the blocks by their first minute. Keep `free`, the first minute not closed by any block seen so far. For a block that starts at `s`, the stretch before it has length `s - free`. Count it if it is long enough, then set `free` to the larger of `free` and `e + 1`. A fake block at `t + 1` closes the last stretch.

## Writing The Solution

Read the input, call `freightStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:freight-slot-between-closed-mi-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `free = e + 1`, or using `s - free + 1` as the length of a stretch. Check the length on a stretch of one minute.

**In interval sweeps the furthest end matters, not the last end.**

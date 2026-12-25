## Problem

**Which log lines lie within `B` lines before or `A` lines after an alert?**

```text
Input                    Output
1 1                      09:05 INFO papers out
09:00 INFO doors open    09:10 ALERT phone rang
09:05 INFO papers out    09:15 INFO quiet again
09:10 ALERT phone rang
09:15 INFO quiet again
09:20 INFO halfway
```

The only alert is at `09:10`; one line before it and one after it give the three printed lines.

## Understand The Problem

- Only the level right after the time decides an alert.
- The two numbers can differ, so before and after are asked separately.
- A `--` line marks a jump in the log.

> **Note:** `grep` can show the surroundings of a match with its context flags.

## Coming Up With The Solution

### Example 1: Two close alerts

Let `B` be 1 and `A` be 0, with six lines where lines 3 and 5 are alerts. The first alert picks lines 2 and 3. The second picks lines 4 and 5. They touch, because line 4 follows line 3, so grep prints lines 2 to 5 as one block without `--`. If line 6 were the second alert instead, lines 5 and 6 would be picked, line 4 would be skipped, and `--` would appear between the blocks.

**Why this example?** It shows the difference between touching blocks and separated ones.

### Brute force

A bash array can hold the log. For each alert mark its neighbours, then walk the array and print marked lines, adding `--` at every jump. It is much code and slow in bash.

### Optimal

`-B "$1"` adds the lines before and `-A "$2"` the lines after. grep merges overlapping and touching ranges and writes `--` between separate ones, even when the context is zero. The pattern `^[0-9]{2}:[0-9]{2} ALERT( |$)` starts at the beginning of the line, matches the time, one space and the level, and demands a space or the end after it.

## Writing The Solution

Read the input, call `show_alerts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(B).

Common mistake: Searching plain `ALERT` picks messages and levels such as `ALERTS`. Using `-C` forces the same size on both sides, and mixing up `-A` with `-B` shows the wrong neighbours.

**After is `-A`, before is `-B`, and anchor what you search for.**

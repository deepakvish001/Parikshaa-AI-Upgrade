## Problem

**How do we number the overs, add the balls of each and give the match total?**

```text
Input         Output
Sunday cup    Match: Sunday cup
1 4 0 6 2 0   1 6 13
              total 13 overs 1
```

The second line of the input is over 1. Its six balls add to 13, and since it is the only over the total is also 13.

## Understand The Problem

- Line 1 is a heading, not an over.
- `NF` is the number of balls in the current line.
- With no overs the total line still appears, with two zeros.

> **Note:** `NR` counts all lines read so far, the heading too.

## Coming Up With The Solution

### Example 1: A short chase

Take `Chase`, then `2 2` and `0 6 1`. Line 1 prints `Match: Chase`. Line 2 has two fields, sum 4, so it prints `1 2 4`. Line 3 prints `2 3 7`. At the end `NR` is 3, so the line is `total 11 overs 2`.

**Why this example?** It shows that the over number is one less than the line number and that each sum starts again.

### Brute force

A shell loop with `read -a` can add the balls one by one. It is correct but verbose, and shell arithmetic over thousands of lines is slow.

### Optimal

Give the first line its own rule and end it with `next`. For every other line set a sum to zero, walk `$1` to `$NF`, add it to the grand total and print `NR - 1`, `NF` and the sum. The `END` block runs after the last line; `NR` still holds the line count there.

## Writing The Solution

Read the input, call `sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total balls) and the extra space is O(1).

Common mistake: Not resetting the sum, or printing a total that was never set, which shows as empty text instead of zero.

**Reset per line, total across lines, and write `t + 0`.**

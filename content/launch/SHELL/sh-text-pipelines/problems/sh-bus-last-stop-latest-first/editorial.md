## Problem

**How do you print the last dash-separated part of every line, starting from the bottom line?**

```text
Input        Output
2            Newest first
depot-noon   level
lake-level   noon
             End of log
```

The log has two trips. The lower one ends at `level`, the upper one at `noon`, so they are printed in that order.

## Understand The Problem

- The last line is the newest trip.
- The last stop is the text after the last dash, or the whole line without a dash.

> **Note:** the number of stops changes from line to line, so no fixed field number works.

## Coming Up With The Solution

### Example 1: two trips of different length

Take `lake-mill-gate` and then `park-school`. `tac` gives `park-school` first. `rev` makes it `loohcs-krap`, `cut` keeps `loohcs`, and `rev` turns it back to `school`. The other line gives `gate`.

**Why this example?** the two lines need different field numbers, yet one pipeline handles both.

### Brute force

A shell loop could store every line, walk the array backwards and trim each line. It works, but it is much longer than a pipeline and slower on large logs.

### Optimal

`tac` prints the lines in reverse order. `rev` then reverses the characters of each line, so the last stop stands first, spelt backwards. `cut -d- -f1` keeps it, and a second `rev` spells it correctly. A line with no dash passes through `cut` unchanged.

## Writing The Solution

Read the input, call `last_stops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: forgetting the second `rev`, or mixing up `tac` (order of lines) with `rev` (order of characters).

**To cut from the right, reverse, cut from the left, and reverse again.**

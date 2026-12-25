## Problem

**How do you print the newest telegram first, cut to the tape width, with every line numbered?**

```text
Input          Output
2 6            1:all-we
reach-monday   2:ll
all-well       3:reach-
               4:monday
```

`all-well` is newer and needs two lines of 6 characters. `reach-monday` then fills lines 3 and 4.

## Understand The Problem

- The order of telegrams is reversed, the order of pieces inside one is not.
- The number counts lines of the tape, not telegrams.

> **Note:** the number and the colon are not part of the width.

## Coming Up With The Solution

### Example 1: two short telegrams on a tape of width 3

Take `abcd` and then `xy`, with width 3. `tac` gives `xy`, `abcd`. `fold -w 3` leaves `xy` and cuts `abcd` into `abc` and `d`. `nl -ba -w1 -s:` writes `1:xy`, `2:abc`, `3:d`.

**Why this example?** the pieces `abc` and `d` stay in order although the telegrams were reversed.

### Brute force

Run `sed -n` once for every line from the last to the first, and cut each with `${text:i:w}` in a loop. With 2000 telegrams that starts 2000 processes.

### Optimal

The three steps have one right order. `tac` works on whole telegrams, so it comes first. `fold -w` then cuts each long line and passes short and empty ones unchanged. `nl` comes last so that it counts tape lines; `-ba` numbers empty ones, `-w1` removes padding and `-s:` sets the colon.

## Writing The Solution

Read the input, call `print_tape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: folding before reversing. The second half of a telegram is then printed above its first half.

**Reverse whole records, then fold, then number.**

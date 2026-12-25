## Problem

**Swap the rows and columns of an untidy comma sheet, filling every hole with a dash.**

```text
Input            Output
3                name,asha,ravi
name,Mon,Tue     Mon,idli,poha
asha,idli,dosa   Tue,dosa,upma
ravi,poha,upma
```

The first output line collects the first cell of all three rows, and so on.

## Understand The Problem

- `-F,` keeps empty cells: two commas in a row make an empty field.
- The number of output lines is the longest row, not the last.
- Only empty or missing cells become `-`.

> **Note:** POSIX awk has no true two-dimensional arrays. `cell[i, j]` joins the two numbers into one key.

## Coming Up With The Solution

### Example 1: A shop of two rows

Rows are `x,0` and `y`. The width is 2. Line 1 takes `x` and `y`. Line 2 takes `0` from the first row; the second row has nothing there, so the line is `0,-`.

**Why this example?** It holds both a zero and a hole in one column.

### Brute force

Running `cut -d, -f j` once for each column reads the sheet again and again and starts many processes.

### Optimal

Read every row once, save each field under its row and column, and keep the largest `NF`. In `END`, the outer loop goes over columns and the inner loop over rows. Build the line with a comma before every cell except the first. A cell that was never stored reads as an empty text, so one test `v == ""` covers both kinds of hole.

## Writing The Solution

Read the input, call `turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * W) and the extra space is O(r * W).

Common mistake: `if (!v)` looks shorter but also replaces `0`, which awk treats as false.

**Store the grid, remember the widest row, and compare with the empty string.**

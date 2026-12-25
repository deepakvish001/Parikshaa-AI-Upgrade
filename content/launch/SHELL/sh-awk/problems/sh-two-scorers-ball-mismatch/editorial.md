## Problem

**How do we compare two books ball by ball, even when their lengths differ or one is empty?**

```text
Input   Output
1       ball 2: A=4 B=6
4       mismatches 1
W
--
1
6
W
```

Ball 1 and ball 3 agree. Ball 2 is `4` in A and `6` in B, so one line and `mismatches 1` are printed.

## Understand The Problem

- Ball `K` is line `K` of each book.
- A missing line is shown as `-`.
- The whole line is compared, extra word included.

> **Note:** `NR` keeps counting across files; `FNR` starts again at 1.

## Coming Up With The Solution

### Example 1: One book stopped early

Let A be `1`, `2`, `3` and B be `1`, `W`. Reading A stores three lines. In B, line 1 matches, line 2 prints `ball 2: A=2 B=W`. At the end B had 2 lines and A had 3, so `ball 3: A=3 B=-` follows, then `mismatches 2`.

**Why this example?** It needs both the comparison while reading and the leftover balls in `END`.

### Brute force

Loop over ball numbers and fetch each line with `sed`. That reads the files again for every ball and becomes far too slow.

### Optimal

Pass both files to one awk. For the first file store `a[FNR]` and remember its length. For the second, look up `a[FNR]`, using `(FNR in a)` to choose `-` when A was shorter, and remember how far B went. In `END` print the balls of A past that point.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `NR == FNR` to spot the first file: if it is empty, the second file also satisfies the test.

**`FNR` lines up two files; `FILENAME` tells them apart.**

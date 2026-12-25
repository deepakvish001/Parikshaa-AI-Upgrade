## Problem

**Which lines of the file are neither blank nor notes?**

```text
Input          Output
# class 7B     Asha present
Asha present   Ravi absent

Ravi absent
```

The first line starts with `#` and the third is empty, so only the two attendance lines are printed.

## Understand The Problem

- Blank means empty, or only spaces and tabs.
- A note is decided by the first visible character only.
- Kept lines are printed exactly as they were, with their leading spaces.

> **Note:** When the unwanted lines are easy to describe, match them and invert the match with `-v`.

## Coming Up With The Solution

### Example 1: Notes and gaps

Take the lines `  # ask Sir`, `Ravi #2 present`, a line of three spaces and `Tara`. The first starts, after its blanks, with `#`, so it goes. The second starts with `R`, so it stays even though it has a `#`. The third reaches its end after the blanks, so it goes. `Tara` stays.

**Why this example?** Each line tests a different part of the pattern.

### Brute force

A bash loop could trim each line and look at its first character. It needs care with tabs and backslashes and is slow on thousands of lines.

### Optimal

The pattern `^[[:space:]]*(#|$)` says it all. `^` anchors the match to the start of the line. `[[:space:]]*` is a character class for spaces and tabs, repeated zero or more times. `(#|$)` then asks for a `#` or for the end of the line, so one pattern covers notes and blank lines. `-E` lets us write the brackets and `|` directly, and `-v` prints every line that does not match.

## Writing The Solution

Read the input, call `real_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(1).

Common mistake: Searching for `#` without the anchor throws away real lines such as `Roll #7`. Writing `^#` misses indented notes, and `^$` misses lines made of spaces or tabs.

**Anchor the start, skip the blanks, then invert with `-v`.**

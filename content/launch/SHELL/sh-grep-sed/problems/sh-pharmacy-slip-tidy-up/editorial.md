## Problem

**Clean a slip by dropping comments and empty lines, tidying spaces and writing two short words in full.**

```text
Input               Output
# call the family   Dolo 650 twice a day
Dolo   650  BD      ORS once a day after food

ORS OD after food
```

The first line is a comment and the third is empty, so both go. In the other two the spaces shrink to one and `BD` and `OD` are expanded.

## Understand The Problem

- A comment may have spaces before its `#`.
- A line of only spaces counts as empty.
- The short words change only when they stand alone.

> **Note:** Signs such as `(`, `,` or `-` are not part of a word.

## Coming Up With The Solution

### Example 1: One messy line

Take `  Cipla   OD,  CODE `. Squeezing gives ` Cipla OD, CODE `, and trimming removes the end spaces. The line is not empty. `OD` is followed by a comma, so it changes; the `OD` inside `CODE` is touched by letters, so it stays.

**Why this example?** It puts the space rules and the word rule on one line.

### Brute force

One `sed` for each rule, joined with pipes, gives the same answer but starts many programs for a simple job.

### Optimal

Put all commands in one `sed`, each in its own `-e`. First delete comments with `^ *#`. Then squeeze runs of spaces, and trim one space at each end. Only now delete `^$`, because a line of spaces has just become empty. Last, replace with `\bOD\b` and `\bBD\b` and the `g` flag, so every copy on the line changes.

## Writing The Solution

Read the input, call `tidy_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: Deleting empty lines before trimming. Lines made of spaces then reach the output as blank lines.

**In a chain of edits, each command sees what the one before left.**

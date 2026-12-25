## Problem

**Remove a numbered range of lines and every draft block from a report, and print the rest.**

```text
Input          Output
1 1            bed 3 stable
NIGHT REPORT   bed 4 asleep
bed 3 stable
BEGIN DRAFT
maybe fever
END DRAFT
bed 4 asleep
```

Line 1 is in the range from 1 to 1. Lines 3, 4 and 5 form a draft block. The two lines that remain are printed in order.

## Understand The Problem

- Both ranges include their end lines.
- The numbers refer to the report before any removal.
- A marker counts only when it is the whole line.

> **Note:** A block that never ends swallows everything after it, which `sed` does on its own.

## Coming Up With The Solution

### Example 1: A short report

Take `2 2` with lines `a`, `b`, `BEGIN DRAFT`, `c`, `END DRAFT`, `d`. The numeric range drops `b`. The pattern range starts at line 3 and drops lines 3, 4 and 5. What is printed is `a` and `d`.

**Why this example?** It shows the two ranges working on the same pass, without disturbing each other.

### Brute force

Loop over the lines with a counter and a flag that says whether you are inside a draft. It is correct, but you must handle the order of the flag changes with care.

### Optimal

A `sed` address range can be two line numbers or two patterns, and `d` drops every line in it. Give both ranges to the same `sed` with `-e`. Each line is read once, keeps its original number, and is tested against both. Anchor the patterns with `^` and `$`, and use double quotes for the numeric part so the shell fills in `a` and `b`.

## Writing The Solution

Read the input, call `clean_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: Joining two `sed` commands with a pipe. The second one numbers the lines that are left, not the lines of the report.

**One `sed`, two ranges, one numbering.**

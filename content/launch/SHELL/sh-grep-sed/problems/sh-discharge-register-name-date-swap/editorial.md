## Problem

**Rewrite the start of every line that has the register shape, and leave everything else exactly as it was.**

```text
Input                            Output
Rao, Asha | 05-03-2025 | fever   Asha Rao | 2025-03-05 | fever
Ward B checked                   Ward B checked
```

The first line starts with a surname, a comma, a first name and a date between bars, so the names swap and the date becomes year first. The second line has no such start and is copied.

## Understand The Problem

- The shape is checked only at the start of the line.
- The text after the second bar is never touched.
- Digit counts are fixed: 2, 2 and 4.

> **Note:** In `sed -E` a plain `|` means "or", so a real bar is written `\|`.

## Coming Up With The Solution

### Example 1: One register line

Take `Sen, Ravi | 14-08-2022 | ok`. Group 1 is `Sen`, group 2 is `Ravi`, and groups 3, 4, 5 are `14`, `08`, `2022`. The replacement writes `\2 \1`, then `\5-\4-\3`, giving `Ravi Sen | 2022-08-14 |`. The part ` ok` was not matched, so it stays.

**Why this example?** It shows that only the matched part is replaced, while the rest of the line rides along.

### Brute force

A `while read` loop can cut each line with string tricks, check every piece and join them again. It needs many lines of code and is slow in the shell.

### Optimal

Describe the start of a good line as one pattern, anchored with `^`. Put brackets round the five pieces you need. In the replacement, write them in the new order with the same spaces and bars. A line that does not match is printed as it is, which is what `sed` does by default, so no second command and no `if` is needed.

## Writing The Solution

Read the input, call `rewrite_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: Writing one rule for the names and another for dates with the `g` flag. The second rule also rewrites dates inside the note.

**Match the whole shape once, then reorder with groups.**

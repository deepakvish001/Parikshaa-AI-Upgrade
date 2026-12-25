## Problem

**For each player line, how do we print the name, the number of innings and the last score?**

```text
Input        Output
Aman:12:30   Aman|2|30
Bina:7:0     Bina|2|0
```

In the first sample each line has three fields, so the innings are 2 and the last field is printed as the last score.

## Understand The Problem

- A colon ends one field and starts the next; spaces are ordinary letters here.
- Lines have different lengths, so a fixed field number cannot find the last score.
- The output keeps the order of the input.

> **Note:** By default awk splits on blanks. You must name the separator with `-F`.

## Coming Up With The Solution

### Example 1: Meera's card

Take the line `Meera Iyer:14:0:27`. Splitting on `:` gives four fields: `Meera Iyer`, `14`, `0`, `27`. So `NF` is 4, the innings are 3 and `$NF` is 27. The printed line is `Meera Iyer|3|27`.

**Why this example?** It has a name with a space and more than two innings, the two things that break careless code.

### Brute force

A `while read` loop can split each line with an array and count its parts. It works, but a shell loop over thousands of lines is slow and long to write.

### Optimal

awk runs its block once for every line. It has already cut the line into `$1`, `$2` and so on, and `NF` holds their count. Set `-F:` for input and `-v OFS='|'` for output, then print `$1`, `NF - 1` and `$NF` separated by commas. The commas are what make awk put `OFS` between the values.

## Writing The Solution

Read the input, call `card`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total characters) and the extra space is O(1).

Common mistake: Writing `$3` for the last score, or leaving the default separator so that a two-word name splits in two.

**`NF` is the count of fields, `$NF` is the last field.**

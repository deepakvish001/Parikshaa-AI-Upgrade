## Problem

**Which whole words of the chat have the shape of two capitals and three digits?**

```text
Input                           Output
I took AB123 yesterday          AB123
please return CD456 and EF789   CD456
no code here                    EF789
```

`AB123` is on the first line and `CD456`, `EF789` on the second; the third line has nothing, so three lines are printed.

## Understand The Problem

- The shape is fixed: two capital letters, then three digits, nothing more.
- Codes come out in reading order and repeats stay.
- A code inside a longer word does not count.

> **Note:** Normally `grep` prints whole lines. With `-o` it prints only the matched text, one match per line, even when one line has many.

## Coming Up With The Solution

### Example 1: A mixed message

Take `give MK220 and MK2201, ask PMK220`. The first `MK220` has a space on both sides, so it is printed. `MK2201` starts the same way but is followed by the digit `1`, so it is rejected. `PMK220` contains `MK220`, but the letter `P` stands before it, so it is rejected too. Only one code comes out.

**Why this example?** It shows why the shape alone is not enough and the borders matter.

### Brute force

A bash script could break every line into words, strip commas and brackets and test each one. The punctuation rules make it long and fragile.

### Optimal

Write the shape as a regular expression. `[A-Z]` is a class that matches one capital letter and `{2}` asks for exactly two of them. `[0-9]{3}` asks for three digits. `-E` turns on extended syntax so the braces need no backslashes. `-o` prints just the match and `-w` demands that the characters around it are not letters, digits or `_`.

## Writing The Solution

Read the input, call `find_codes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(1).

Common mistake: Without `-w` the pattern happily cuts `MK220` out of `MK2201`. Using `+` instead of an exact count accepts `ABC1` too. Piping into `sort -u` loses the order and the repeats.

**Say the exact shape, print only the match, and keep whole words.**

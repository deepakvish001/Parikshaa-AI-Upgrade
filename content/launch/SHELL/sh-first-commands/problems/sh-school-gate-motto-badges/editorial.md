## Problem

**How do you print a padded number and a free text without the shell changing the text?**

```text
Input                Output
2                    Roll 007
7 learn and  share   Motto: learn and  share
42 give 100% daily   Roll 042
                     Motto: give 100% daily
```

The first student has roll `7`, shown as `007`. The motto keeps both spaces before `share`. The second motto holds `%`, which stays a plain sign.

## Understand The Problem

- The motto is everything after the first space of the line, and it may hold several spaces in a row.
- `%` and backslash are ordinary letters of the motto. They must come out as they went in.

> **Note:** the output is compared line by line, so a lost space is already a wrong answer.

## Coming Up With The Solution

### Example 1: a motto with a gap and a percent sign

Take roll `3` and the motto `do  50%`, with two spaces. `printf 'Roll %03d\n' "$roll"` prints `Roll 003`. Then `echo "Motto: $motto"` hands one single argument to `echo`, so the two spaces and the `%` arrive untouched: `Motto: do  50%`.

**Why this example?** it has both traps at once, the double space and the percent sign.

### Brute force

Build the number by hand: add a `0` in front while it is shorter than three digits, then print. It is correct, but it is a loop to write for something the shell can already do, and every extra line is a chance for a slip.

### Optimal

`printf` reads its first argument as a pattern. `%03d` means a whole number, at least three wide, filled with zeros. Keep the pattern fixed and in single quotes. Put your own data in the later arguments or inside a quoted `echo`. Double quotes around `$motto` stop bash from cutting it into words. In bash, plain `echo` also leaves backslashes alone.

## Writing The Solution

Read the input, call `badge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length of one line).

Common mistake: writing `printf "Motto: $motto\n"`. It works for easy words and breaks on the first motto with `%` or a backslash, because that text is now read as the pattern.

**Quote every variable, and never put user text inside the printf pattern.**

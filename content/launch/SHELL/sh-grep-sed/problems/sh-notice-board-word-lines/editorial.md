## Problem

**How many lines hold the given word as a whole word?**

```text
Input                  Output
test                   2
maths test on monday
sports day on friday
science test moved
```

The first and third notices contain `test` standing alone, the second does not have it at all, so the answer is 2.

## Understand The Problem

- The first input line is the word; the driver reads it and passes it as `$1`.
- The notices are what is left on standard input, so your command reads them directly.
- We count lines, not occurrences, and capital letters matter.

> **Note:** `grep` prints lines that match a pattern. Two flags turn it into exactly the counter we need.

## Coming Up With The Solution

### Example 1: Fee notices

Take the word `fee` and the lines `fee due`, `coffee break`, `late-fee, fee waived` and `fees list`. Line one matches. In line two `fee` sits inside `coffee`, so it does not count. Line three matches, once, although it has the word twice. In line four `fee` is followed by `s`. The answer is 2.

**Why this example?** It shows the three traps together: a longer word, a hyphen as a border, and two hits on one line.

### Brute force

One could loop over the lines in bash, find the word with `[[ ... ]]` and look at the characters on both sides. It works, but it is long, easy to get wrong and slow for thousands of lines.

### Optimal

`grep` already knows both ideas. `-w` accepts a match only when the characters around it are not letters, digits or `_`. `-c` prints the number of matching lines and prints `0` when nothing matches. So `grep -c -w -e "$1"` is the whole answer. The `-e` keeps a pattern safe even if it starts with a dash, and the quotes keep the word as one argument.

## Writing The Solution

Read the input, call `count_notices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(1).

Common mistake: Writing `grep -o -w word | wc -l` counts every occurrence, so a line with two hits counts twice. Leaving out `-w` counts `coffee` for `fee`. Adding `-i` counts `Fee` too, which the task forbids.

**`-c` counts lines, `-w` keeps only whole words.**

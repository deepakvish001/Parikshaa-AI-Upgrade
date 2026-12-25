## Problem

**How many names are in the file, and what are the first and last ones, cleaned and in capitals?**

```text
Input        Output
asha   rao   3
Vivek Nair   ASHA RAO
meena das    MEENA DAS
```

The register has three lines, so the count is `3`. The first line becomes `ASHA RAO` after the extra spaces are squeezed; the last is `MEENA DAS`.

## Understand The Problem

- The count is the number of lines, not of words.
- A name may hold wide gaps; only one space may stay between words.

> **Note:** the file is given by its path, so it can be read three times.

## Coming Up With The Solution

### Example 1: a short register

Take the lines `om  puri`, `lata` and `ved   vyas`. `wc -l < "$1"` prints `3`. `head -n 1` gives `om  puri`; `tr -s ' '` makes it `om puri`, and `tr 'a-z' 'A-Z'` makes it `OM PURI`. `tail -n 1` gives the third line, which ends up as `VED VYAS`.

**Why this example?** the gaps differ in width, and the middle line must not appear.

### Brute force

Read every line in a `while` loop, remember the first and the latest one and add to a counter. It is correct, but it is many lines and slow on a big file, when three ready commands do the job.

### Optimal

`wc -l` counts lines. If you pass the file as a name, it prints the name after the number, so send the file in with `<`. `head -n 1` takes the first line and `tail -n 1` the last. The `|` sends one command's output into the next. `tr -s ' '` squeezes each run of spaces into one, and `tr 'a-z' 'A-Z'` turns small letters into capitals.

## Writing The Solution

Read the input, call `report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: writing `wc -l "$1"`. The output then carries the file's path as well, and the judge sees an extra word.

**Small commands joined by pipes do the work of a loop.**

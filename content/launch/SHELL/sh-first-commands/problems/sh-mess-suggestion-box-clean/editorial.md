## Problem

**How do you join two files, clean their characters and count one mark?**

```text
Input               Output
2                   MORE CHAI PLEASE!
more chai please!   LESS OIL
less  oil           GOOD DAL!!
good dal!!          shouts: 3
```

The three notes come out in order, the double space shrinks to one, letters turn capital, and the three `!` are counted.

## Understand The Problem

- The morning file comes first.
- Digits go before spaces are squeezed.
- `X` counts characters, not lines.

> **Note:** `tr` reads only its input stream; it takes no file name.

## Coming Up With The Solution

### Example 1: a number between two words

Take `bed 7 broken`. Removing the digit leaves `bed`, two spaces, `broken`. Squeezing now gives one space. In capitals it is `BED BROKEN`. Had we squeezed first, both spaces would have been single then, and the gap of two would remain.

**Why this example?** the order of the filters changes the answer.

### Brute force

Loop over both files with `read` and change each line using Bash pattern replacement, adding up the marks by hand. It needs many lines of code and is slow on a big box.

### Optimal

`cat morning.txt evening.txt` produces one stream. `tr -d '0-9'` drops digits, `tr -s ' '` squeezes spaces, `tr 'a-z' 'A-Z'` makes capitals. For the count, `tr -cd '!'` throws away everything that is not `!`, and `wc -c` counts what is left. `$( )` puts that number into the last line.

## Writing The Solution

Read the input, call `clean_suggestions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: using `grep -c '!'`, which gives the number of lines with a mark, so `no!!` counts once.

**One filter, one job, and put them in the right order.**

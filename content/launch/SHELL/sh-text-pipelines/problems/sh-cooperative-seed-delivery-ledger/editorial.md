## Problem

**Who delivered how much, which members delivered nothing, and which ids are unknown?**

```text
Input       Output
3 4         GOT 34 Kamla 70
21 Balbir   GOT 21 Balbir 25
34 Kamla    NONE 57 Deep
57 Deep     GUEST 80 12
34 40
21 25
34 30
80 12
```

Kamla and Balbir are on both lists, Deep is only on the roster, and 80 is only in the log.

## Understand The Problem

- The log has many lines per id, so it must be summed first.
- The three groups have different orders.

> **Note:** The order `join` needs is not the order you print.

## Coming Up With The Solution

### Example 1: ids of different lengths

Take the roster `6 Om`, `15 Uma` and the log `40 2`, `6 3`, `6 4`. Summing the log gives `40 2` and `6 7`. As text, `15` sorts before `6`, and `40` sorts before `6`. A plain `join` of the two sorted streams finds only id 6 and gives `6 Om 7`. `join -v 1` finds `15 Uma`, which has no delivery. `join -v 2` finds `40 2`, which has no member.

**Why this example?** text order and number order differ here, and each of the three groups gets one line.

### Brute force

For every member, scan the whole log, and for every log id, scan the roster. With 40000 lines in each this is far too slow.

### Optimal

One `awk` pass adds the kilograms per id. `join` reads two streams sorted as text on the id, which `<( ... )` hands to it without any temporary file of your own. Its option `-v` prints the lines of one side that found no partner. After each `join`, a numeric `sort` puts that group in printing order and `sed` adds the word in front.

## Writing The Solution

Read the input, call `ledger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: Sorting with `-n` before `join` looks natural, but `join` compares text and then skips matches.

**Sort as text to match, and sort again as numbers to print.**

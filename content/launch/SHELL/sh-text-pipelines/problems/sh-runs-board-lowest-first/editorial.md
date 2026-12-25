## Problem

**How do you order comma-separated lines by the number in their second field?**

```text
Input      Output
3          Scorecard
meera,45   asha,12
asha,12    kabir,30
kabir,30   meera,45
           3 batters
```

The runs are 45, 12 and 30. From small to large that is 12, 30, 45, so `asha` is first and `meera` last.

## Understand The Problem

- Each line has two fields, split by a comma.
- The order is by the second field, as a number; the name only decides a tie.

> **Note:** text order and number order are different for `9` and `100`.

## Coming Up With The Solution

### Example 1: three small scores

Take `raj,7`, `om,15` and `lata,7`. The numbers are 7, 15 and 7. The two sevens come first, and `lata` is before `raj` in the alphabet. Then comes `om,15`.

**Why this example?** it has a tie, and a case where text order would put 15 before 7.

### Brute force

One could read all lines into an array and keep picking the smallest one. In a shell that needs two loops and slows down badly with thousands of lines.

### Optimal

`sort` already does the work. `-t,` says the fields are split by commas. `-k2,2n` sorts by field 2 only, from its start to its end, as a number. `-k1,1` then orders equal runs by name. `export LC_ALL=C` makes the alphabet order the same on every machine.

## Writing The Solution

Read the input, call `rank_batters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `-k2` without `n`, which compares the digits as letters, so `100` lands before `9`.

**For numbers in a column, give `sort` the separator, the field and the letter `n`.**

## Problem

**How do you report on a file that may be missing, hold only a heading, or hold names?**

```text
Input         Output
2 30          GANGA BLOCK: 2 plates, Rs 60, first Asha, last Ravi
ganga.txt     TAPTI BLOCK: no plates
3             yamuna.txt: missing
Ganga block   ok: 1, empty: 1, missing: 1
Asha
Ravi
tapti.txt
1
Tapti block
3
ganga.txt
tapti.txt
yamuna.txt
```

Ganga gives two plates and Rs 60, Tapti only has a title, and Yamuna does not exist, one call of each kind.

## Understand The Problem

- The title is not a plate.
- The status matters as much as the line.
- File names and names may hold spaces and `*`.

> **Note:** a file that is missing and a file with no plates are different answers.

## Coming Up With The Solution

### Example 1: a register with one name

Take a file with the lines `b wing` and `Tara`, at rate 15. It exists. The title in capitals is `B WING`. `wc -l` says 2, so there is 1 plate and Rs 15. The second line is `Tara` and the last line is `Tara` too. The function prints the line and returns 0.

**Why this example?** with one name, first and last are the same line, a good check of the two commands.

### Brute force

Read the file with a `while` loop on every call, skip the title, count and remember names. It is correct but long, and each `read` needs `IFS=` and `-r`.

### Optimal

First `[ -f "$1" ]`; on failure print and `return 2`. The title is `head -n 1` passed through `tr`. Plates are `$(wc -l < "$1")` minus one, inside `$(( ))`. With zero plates, `return 1`. The first name is `head -n 2 | tail -n 1`, the last is `tail -n 1`. Keep `"$1"` and the final line in double quotes.

## Writing The Solution

Read the input, call `report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(1).

Common mistake: writing `return` with no number after an `echo`, which tells the script that all went well.

**Check the bad cases first, give each its own number.**

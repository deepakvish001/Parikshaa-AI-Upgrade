## Problem

**How does a function answer three ways using the statuses of two commands?**

```text
Input   Output
2 1 3   Asha: served
Asha    code: 0
Ravi    Ravi: pay first
Asha    code: 1
Asha    Kabir: not a resident
Ravi    code: 2
Kabir   plates: 1
```

Asha passes both checks, Ravi fails the second, and Kabir fails the first, so only one plate is given.

## Understand The Problem

- A command answers yes or no with its status, not with text.
- `serve` must both print and return.
- Residence is checked before fees.

> **Note:** inside a function `return` sets the status; `echo` does not.

## Coming Up With The Solution

### Example 1: a student who left

Take Sana, on the paid list but not a resident. `resident "Sana"` fails, so the part after `||` runs: it prints `Sana: not a resident` and returns 2. `paid` is never asked. The script reads 2 from `$?` and gives no plate.

**Why this example?** it shows that the order of the checks matters.

### Brute force

Call both commands, save `$?` right after each one, and compare the two numbers in an `if` ladder. It works, but the status must be saved at once, because the next command overwrites it.

### Optimal

`resident "$1" || { ...; return 2; }` handles strangers and leaves. Then `paid "$1" || { ...; return 1; }` handles unpaid students. Whoever reaches the last line is served, and the successful `echo` gives status 0. The quotes keep a name like `Asha Rao` in one piece.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (r + p)) and the extra space is O(1).

Common mistake: printing the right line in an `if` but never returning, so every call looks successful and every student is counted as a plate.

**Print for people, return a status for the script.**

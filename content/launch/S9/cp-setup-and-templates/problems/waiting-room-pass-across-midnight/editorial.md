## Problem

**For each pass, print the minutes still left, or -1 if it has run out.**

```text
Input             Output
4                 40
10:00 10:20 60    0
23:50 00:20 30    -1
09:00 11:00 100   10
23:59 00:09 20
```

The four passes were used for 20, 30, 120 and 10 minutes. Their limits are 60, 30, 100 and 20, so the answers are 40, 0, -1 and 10.

## Understand The Problem

- `b` is the time of purchase and `c` is the time of the check.
- The check is less than a day later, so there is exactly one possible number of minutes used.
- A value of 0 is a good pass; -1 is an expired one.

> **Note:** The two clock times alone do not tell the date, so the promise of less than 24 hours is what fixes the answer.

## Coming Up With The Solution

### Example 1: a check just after midnight

A pass bought at 23:40 for 45 minutes is checked at 00:15. The times are 1420 and 15 minutes. The difference is -1405, and adding 1440 gives 35. So 10 minutes are left.

**Why this example?** The plain subtraction goes negative here, which is the case that the samples of a careless program often miss.

### Brute force

Walk a clock from b to c one minute at a time and count. It is correct and takes at most 1439 steps for each check, which is a good partner for a stress test.

### Optimal

Read each time as hours times 60 plus minutes. The used time is `(c - b + 1440) % 1440`. If it is not larger than `d`, print `d` minus it, else print -1.

## Writing The Solution

Read the input, call `passLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waiting-room-pass-across-midni-run]]

The time complexity is O(t) and the extra space is O(t).

Common mistake: writing `(c - b) % 1440` in C++, Java or JavaScript. The remainder of a negative number stays negative there.

**Before a remainder of a difference, add the modulus.**

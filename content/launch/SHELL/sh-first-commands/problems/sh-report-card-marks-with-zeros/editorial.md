## Problem

**How do you add marks typed with leading zeros and show the average with one decimal, using only whole numbers?**

```text
Input                  Output
2                      Asha Rao: total 200, average 66.6
075 080 045 Asha Rao   Kabir: total 27, average 9.0
008 010 009 Kabir      Class total: 227
```

Asha's marks are 75, 80 and 45, a total of 200 and an average of 66.6. Kabir's total is 27, an average of 9.0. The class total is 227.

## Understand The Problem

- Every mark has three characters, so most of them begin with `0`.
- The average is cut after one digit, never rounded up.

> **Note:** bash has no decimal numbers, so the point is something you print yourself.

## Coming Up With The Solution

### Example 1: a mark of ten

Take the marks `010`, `021` and `040`. Written as `10#$a` they are 10, 21 and 40, so the total is `71`. The whole part is `71 / 3`, which is `23`. The tenth is `71 * 10 / 3 % 10`: `710 / 3` is `236`, and its last digit is `6`. The average prints as `23.6`.

**Why this example?** without `10#`, `010` would silently count as eight.

### Brute force

Strip the zeros from each mark with a loop before adding. It works, but it is extra code, and you must remember to keep one zero for `000`.

### Optimal

In `$(( ))` a leading `0` means base eight. So `010` is 8, and `008` is an error, because 8 is not a base eight digit. Writing `10#$a` says "read this in base ten". For the average, `total / 3` gives the whole part. Multiply by ten before dividing to keep one more digit, then `% 10` picks it out. Read the name with the last variable of `read -r`, and print it quoted.

## Writing The Solution

Read the input, call `report_cards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding the marks as they are. Small tests with marks like 75 written without zeros pass, but the real input gives wrong sums or errors.

**Numbers from text with leading zeros need `10#` in front.**

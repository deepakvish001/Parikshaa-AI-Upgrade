## Problem

**How many rows are full, how many students are left, and how many places of the last row are free?**

```text
Input   Output
2       4 3 2
23 5    5 0 0
20 4
```

With 23 students in rows of 5, four rows are full and take 20 students. Three are left, so 2 places are free. With 20 students in rows of 4 nothing is left.

## Understand The Problem

- `s` can be as large as `10^12`; bash whole numbers are 64 bits wide, so this is safe.
- When the division is exact, there is no short row, and both later numbers are `0`.

> **Note:** bash has no decimals here; every division gives a whole number.

## Coming Up With The Solution

### Example 1: one student too many

Take 13 students in rows of 6. `13 / 6` is `2`, so two rows are full. `13 % 6` is `1`, so one student stands in the short row. The free places are `(6 - 1) % 6`, which is `5`. The line printed is `2 1 5`.

**Why this example?** a single student shows clearly that the short row has many free places.

### Brute force

Put students into rows one by one in a loop and count. It gives the right numbers, but with `10^12` students it would never finish.

### Optimal

Inside `$(( ))` bash does whole number arithmetic, and variables need no `$` there. `s / k` is the number of full rows. `s % k` is what stays over. The free places are `k - s % k`, except when nothing stays over: then this gives `k` instead of `0`. Taking `% k` once more turns that `k` into `0` and leaves every other value as it was.

## Writing The Solution

Read the input, call `rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(1).

Common mistake: printing `k - s % k` alone. It is right for every short row and wrong exactly when all rows are full.

**After finding what is missing to a multiple, take `% k` again to cover the exact case.**

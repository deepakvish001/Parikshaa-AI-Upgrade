## Problem

**Count the seats that get the same roll number in the row by row order and in the column by column order.**

```text
Input   Output
3       3
3 5     4
4 4     2
2 6
```

In the 3 by 5 hall the rule is `i*4 = j*2`, so `j = 2*i`. The rows 0, 1 and 2 give the seats (0,0), (1,2) and (2,4), so the count is 3.

## Understand The Problem

- `r` is the number of rows and `c` the number of seats in a row.
- The roll numbers run from 1 to `r*c` in both photos, only the direction of filling changes.
- A hall with one row or one column does not change at all, so its answer is `r*c`.

> **Note:** The sides can be 10^9, so the hall has up to 10^18 seats. We can never visit them; we need a formula.

## Coming Up With The Solution

### Example 1: a hall of 4 rows and 7 columns

Take `r = 4` and `c = 7`. The rule is `i*6 = j*3`, so `j = 2*i`. For rows 0, 1, 2 and 3 the column is 0, 2, 4 and 6, and all of them are below 7. So 4 wrestlers stay, which is `gcd(3, 6) + 1`.

**Why this example?** Here one of `r-1`, `c-1` divides the other, and the staying seats make a slanted line that is easy to see.

### Brute force

Visit every seat and compare the two roll numbers. That is `r*c` steps for one hall, up to 10^18, which never ends.

### Optimal

Number rows and columns from 0. The first photo puts roll `i*c + j + 1` at `(i, j)`, the second puts `j*r + i + 1` there. They are equal when `i*(c-1) = j*(r-1)`. Let `g = gcd(r-1, c-1)`. Then `i` must be a multiple of `(r-1)/g`, and `i` runs from 0 to `r-1`, which gives `g+1` choices, each with one valid `j`. With one row or one column every seat stays.

## Writing The Solution

Read the input, call `sameSeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:same-seat-in-both-mess-photos-run]]

The time complexity is O(t · log(min(r, c))) and the extra space is O(1).

Common mistake: counting only the diagonal, or forgetting the `+1` for the first seat.

**Write down what a seat gets in both orders, and the whole grid turns into one equation.**

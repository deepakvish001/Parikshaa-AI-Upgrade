## Problem

**Which two functions check a train number and print a fare for the counter?**

```text
Input        Output
3            1 12952 2798
12952 1384   2 4A12 INVALID
4A12 100     3 12004 130
12004 20     TOTAL 2928
```

`12952` has five digits, so its fare is `2798`. `4A12` is too short and holds a letter. `12004` goes `20` km, which is charged as `50`, giving `130`. The two fares add to `2928`.

## Understand The Problem

- `valid_train` speaks only through its status.
- `fare` speaks only through its output.
- Both share the shell with the script, so their variables must be `local`.

> **Note:** `return` cannot carry a fare, since a status goes only up to `255`.

## Coming Up With The Solution

### Example 1: two requests

For `33333 10`, `valid_train` matches the pattern and returns `0`, so the `then` branch runs. `fare 10` raises the distance to `50` and prints `130`. For `3333 10` the pattern fails, the function returns `1`, and `fare` is never called.

**Why this example?** it shows both kinds of answer and the minimum distance.

### Brute force

Check the length, then each character in a loop. It is correct if the loop variable is `local`, but it is many lines for one question.

### Optimal

A `case` pattern compares the whole word, so `[1-9]` followed by four `[0-9]` says all the rules at once. Return `0` on a match and `1` otherwise. In `fare`, keep the distance in a `local`, raise it to `50` if needed, and `echo` the sum. The script catches it with `cost=$(fare "$km")`.

## Writing The Solution

Read the input, call `valid_train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: looping with `i` inside `valid_train` without `local`; the script's request number changes and the lines are numbered wrongly.

**Status for yes or no, output for values, and `local` for everything inside.**

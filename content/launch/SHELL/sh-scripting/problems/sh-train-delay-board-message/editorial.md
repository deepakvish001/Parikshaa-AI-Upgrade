## Problem

**Which message does the board show for a delay of `d` minutes?**

```text
Input   Output
3       ON TIME
0       SLIGHTLY LATE
10      LATE
40
```

The delay `0` gives `ON TIME`. The delay `10` lies from `1` to `15`, so it is only slightly late. The delay `40` is above `15` and below `180`, so it is `LATE`.

## Understand The Problem

- `d` can be negative, and that has its own message.
- `15` belongs to `SLIGHTLY LATE` and `180` belongs to `REFUND`.
- The function is called once for each train and prints one line.

> **Note:** the two limits `15` and `180` are the places where mistakes happen.

## Coming Up With The Solution

### Example 1: a train at the limit

Take the delay `15`. It is not below `0` and not equal to `0`. The next test is `-le 15`, which is true, so the board shows `SLIGHTLY LATE`. A delay of `16` fails that test, passes `-lt 180` and shows `LATE`.

**Why this example?** one minute changes the message, so the sign of each test matters.

### Brute force

Write five separate `if` blocks, each with both ends of its range. It runs fine, but every limit is written twice, and a slip leaves a gap or prints two messages.

### Optimal

Put the ranges in rising order in one `if`, `elif`, `else` chain. Bash stops at the first true test. So when the test for `15` runs, we already know that `d` is at least `1`. Each branch needs only its upper end, and the last `else` takes everything that is left.

## Writing The Solution

Read the input, call `train_status`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `[[ $d > 15 ]]`. The sign `>` compares text there, so `5` counts as more than `15`, because the character `5` comes after `1`.

**In Bash, numbers are compared with `-lt` and friends, not with `<` and `>`.**

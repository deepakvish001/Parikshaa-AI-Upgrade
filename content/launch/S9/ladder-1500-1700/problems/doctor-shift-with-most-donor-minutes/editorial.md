## Problem

**Choose the start of a shift of length T that collects the most donor-minutes.**

```text
Input   Output
2 7     5
0 3
5 9
```

With donors 0 to 3 and 5 to 9 and T equal to 7, the shift 0 to 7 collects 3 and 2, which is 5.

## Understand The Problem

- A donor adds only the common part of the stay and the shift.
- Start minutes are whole numbers from 0.
- The total can pass 32 bits.

> **Note:** Starting when a donor arrives is not enough.

## Coming Up With The Solution

### Example 1: two leaving together

With donors 0 to 4, 5 to 10, 8 to 10 and T equal to 8, start 0 gives 4 + 3 = 7, start 5 gives 5 + 2 = 7, and start 2 gives 9. Start 2 is where the shift ends exactly at minute 10.

**Why this example?** The best start comes from an end time, not from any arrival.

### Brute force

Try every start minute and add all donors. Minutes go up to a billion, so this cannot finish.

### Optimal

For one donor the share, seen as a function of the start `s`, rises with slope 1 from `l - T`, stops rising at `r - T`, starts falling at `l` and is flat again from `r`. The total is the sum of such shapes, so it is a broken line. Its maximum is at a bend. Put the slope changes +1, −1, −1, +1 at these four points, sort them, and walk. Between two bends add slope times distance to the value.

## Writing The Solution

Read the input, call `bestShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:doctor-shift-with-most-donor-m-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trying only `s = l`. The best shift may instead end when somebody leaves.

**A sum of simple bent lines is maximised by sweeping its bends.**

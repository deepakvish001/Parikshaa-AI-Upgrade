## Problem

**Choose the start of the repeating rounds that meets the most patients, and count such starts.**

```text
Input   Output
3 10    2 2
3 5
14 16
8 11
```

The three patients allow x in 3 to 5, in 4 to 6, and in 8 to 1 around the circle. Two of them overlap only at 4 and 5.

## Understand The Problem

- Both ends of the awake time count.
- Rounds repeat every P minutes.
- The second number counts values of x, not events.

> **Note:** P can be a billion, so x cannot be listed.

## Coming Up With The Solution

### Example 1: around the corner

With P equal to 10, a patient awake from 8 to 12 allows x = 8, 9, 0, 1, 2. A patient awake from 19 to 21 allows x = 9, 0, 1. Both are met for 9, 0 and 1, so the answer is 2 3.

**Why this example?** Both stretches cross from 9 back to 0, which a plain interval sweep gets wrong.

### Brute force

Try each x and test each patient. That is P times n, up to 4 times ten to the 13.

### Optimal

A round meets patient `i` exactly when `x` equals some minute of `l` to `r` modulo `P`. If there are `P` or more minutes, every `x` works. Otherwise the good values run from `l mod P` to `r mod P` going around the circle, so they are one range, or two when it passes `P - 1`. Make +1 and −1 events, sort them, and sweep from 0 to `P`. Each piece between two events has one count. Keep the largest count and add up the lengths of the pieces that have it.

## Writing The Solution

Read the input, call `bestOffset`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nurse-round-offset-sees-most-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting events instead of lengths, or swapping the ends of a wrapped range.

**A repeating schedule turns time into a circle.**

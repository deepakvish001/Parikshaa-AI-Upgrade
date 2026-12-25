## Problem

**Count the groups of k free berths inside one compartment, and give the first such group.**

```text
Input       Output
9 4 3       1 2
X....X...
```

The compartments are berths 1 to 4, 5 to 8 and 9. In the first, only berths 2 to 4 are three free berths. In the second, berth 6 is booked, and berths 7 and 8 are only two. So there is one choice.

## Understand The Problem

- `chart` has one letter for each berth, `.` free and `X` booked.
- Choices may share berths; they are told apart by the first berth.
- A choice never crosses from one compartment into the next.

> **Note:** Berth `i` (counting from 0) starts a new compartment when `i % c` is `0`.

## Coming Up With The Solution

### Example 1: overlapping choices

Take one compartment of 5 free berths and a family of 3. The choices start at berths 1, 2 and 3. So the answer is 3 choices, first berth 1.

**Why this example?** It shows that the groups overlap, so you must not start counting again after finding one.

### Brute force

For every first berth, look at all `k` berths. With `n` and `k` large this is billions of checks.

### Optimal

Keep `run`, the number of free berths in a row ending at the current berth, inside its compartment. Set it to 0 when a compartment starts. Then add 1 for a free berth, or set 0 for a booked one. Whenever `run >= k`, one choice ends here: count it, and if it is the first, its first berth is `i - k + 2`.

## Writing The Solution

Read the input, call `familySpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-berths-inside-one-compa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to reset at a compartment wall, or emptying the run after each choice.

**A run that knows where to stop counts all the windows in one pass.**

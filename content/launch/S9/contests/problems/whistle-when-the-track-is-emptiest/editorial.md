## Problem

**Find the earliest second with the fewest athletes on the track, and that number.**

```text
Input   Output
4 12    11 0
1 4
1 6
3 8
8 10
```

The ranges cover every second from 1 to 10, and seconds 11 and 12 have nobody. The earliest is 11, with 0.

## Understand The Problem

- An athlete is on the track at both l and r.
- The answer is a pair: the second, then the count.
- T can be 10^9, so seconds cannot be listed one by one.

> **Note:** The count goes down only when somebody leaves, so a best earliest second is second 1 or right after an end.

## Coming Up With The Solution

### Example 1: a busy start that clears once

Take T = 9 with ranges 1 to 5 and 4 to 9. The candidates are second 1 with one athlete and second 6 with one athlete. Second 10 is outside. The tie goes to the earlier one, so the answer is second 1 with 1.

**Why this example?** It shows that second 1 must be checked and that nothing after T may be used.

### Brute force

Count the athletes in every second from 1 to T. It is correct, but with T up to 10^9 it takes far too long.

### Optimal

Sort the starts and the ends on their own. For each candidate second in increasing order, move one pointer over starts that are at most the second and another over ends that are smaller than it. Their difference is the count. Keep the first smallest one.

## Writing The Solution

Read the input, call `quietSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:whistle-when-the-track-is-empt-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting second 1, or taking r + 1 even when it is past T.

**A minimum over intervals can only begin at the start of the range or just after an interval ends.**

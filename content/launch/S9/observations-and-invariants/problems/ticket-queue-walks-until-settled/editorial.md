## Problem

**Count the walks that happen before no queue is longer than the one after it.**

```text
Input     Output
4         3
1 0 1 0
```

The queues `1 0 1 0` end as `0 0 1 1`. The positions of the two people add to 4 at the start and 7 at the end, so there are 3 walks.

## Understand The Problem

- `a[i]` is a count of whole people.
- A walk goes one window to the right.
- The order of walks does not change the answer.

> **Note:** Add the window numbers of all people. Every walk raises this sum by exactly 1, so the answer is the final sum minus the first sum.

## Coming Up With The Solution

### Example 1: a tie of averages that still moves

Take `1 0 0 1 0`. The first three windows settle as `0 0 1` and the last two as `0 1`. The left one ends with 1 and the right one starts with 0, so a person walks across. All five settle as `0 0 0 1 1`.

**Why this example?** The left stretch has the smaller average, yet the two must still join.

### Brute force

Move one person at a time. The number of walks can reach about 10^13, so this cannot finish.

### Optimal

A settled stretch holds queues of only two sizes, q and q + 1, with the shorter ones first. Read the windows from left to right and put each as a new stretch on a stack. While the longest queue on the left, the average rounded up, is more than the shortest queue on the right, the average rounded down, join the two. Then work out the position sum of each stretch with a formula.

## Writing The Solution

Read the input, call `countWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-queue-walks-until-settl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining only when the left average is not smaller. People are whole, so `1 0 0 1 0` shows that this is wrong.

**A sum that every move raises by one counts the moves without doing them.**

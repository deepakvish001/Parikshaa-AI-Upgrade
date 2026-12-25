## Problem

**Find the most marks when questions are read in order and reading costs time even for skipped ones.**

```text
Input    Output
1        11
4 12 2
5 6
3 5
4 6
9 30
```

Stopping after question 2 leaves 8 minutes for solving, enough for 5 and 3. Going on to question 3 or 4 costs more reading than it gains.

## Understand The Problem

- Every question up to the last solved one is read.
- After that last one you stop, so later questions cost nothing.
- A question is solved at most once.

> **Note:** The reading cost does not depend on which questions you solve, only on how far you go.

## Coming Up With The Solution

### Example 1: a jewel placed late

Take T = 9, r = 2 and questions (3, 4), (3, 4), (3, 20). Reading all three costs 6, leaving 3 minutes: solving the last gives 20. Stopping after two leaves 5 minutes and only 4 marks.

**Why this example?** It shows that the best stopping point can be the far end even though less solving time remains.

### Brute force

Try every set of questions and charge reading up to its last one. It doubles with each question, so it is only for stress testing.

### Optimal

Process the questions in order with a 0/1 knapsack on solving time, filling capacity from high to low. After question k, the answer for stopping there is the table value at `T - r × k`. Take the best over all k.

## Writing The Solution

Read the input, call `bestMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:recruitment-paper-reading-time-run]]

The time complexity is O(n · T) and the extra space is O(T).

Common mistake: adding `r` to the weight of each question. That makes skipping free, and skipping is not free.

**When a cost depends only on how far you go, fix how far and let the knapsack choose the rest.**

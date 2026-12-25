## Problem

**Add the longest queue over all ways to spread `S` people over `n` counters.**

```text
Input   Output
4 4     89
```

With 4 counters and 4 people there are 35 pictures. Summing the largest number of each gives 89.

## Understand The Problem

- A picture is `n` non-negative integers that sum to `S`; order matters.
- People are identical, so there are `C(S+n-1, n-1)` pictures.
- The answer is a sum, not an average.

> **Note:** The longest queue is at most `S`, and a tail sum turns it into yes or no questions.

## Coming Up With The Solution

### Example 1: two counters

Take `n = 2`, `S = 2`. The pictures are (0,2), (1,1), (2,0), with longest queues 2, 1, 2. The sum is 5.

**Why this example?** Two counters can both reach level 1 in (1,1), which needs the correction for two queues.

### Brute force

Generate every picture and take its maximum. There are `C(S+n-1, n-1)` of them, astronomically many.

### Optimal

The maximum equals the number of levels `t ≥ 1` reached by some counter. So add, over every `t`, the pictures where some counter has at least `t`. If `j` chosen counters have at least `t`, remove `j·t` people and spread the rest: `C(S - j·t + n - 1, n - 1)`. Inclusion-exclusion gives `(-1)^(j+1) C(n, j)` in front. Swap the loops: for each `j`, add the free counts at `S-j, S-2j, ...`. The total number of terms is about `S ln S`.

## Writing The Solution

Read the input, call `totalLongest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-ticket-queue-over-all-run]]

The time complexity is O(S log S + n) and the extra space is O(n + S).

Common mistake: counting each counter separately and stopping, which counts pictures with two long queues twice.

**Sum the maximum level by level, and the harmonic sum keeps it fast.**

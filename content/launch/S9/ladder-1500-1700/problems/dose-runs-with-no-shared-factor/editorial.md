## Problem

**Count the runs of neighbouring timers where no two share a factor above 1.**

```text
Input          Output
5              11
6 35 11 10 9
```

In `6 35 11 10 9` the runs ending at the first three timers give 1, 2 and 3. Timer 10 clashes with 6 and 35, so its run starts at 11. Timer 9 clashes with 6 only, which is already outside.

## Understand The Problem

- A run is a block of neighbours.
- Every pair inside a run matters, not only neighbours.
- A timer of 1 hour never clashes.

> **Note:** Two numbers share a factor above 1 exactly when some prime divides both.

## Coming Up With The Solution

### Example 1: a clash that reaches back

Take 3, 4, 5, 9. The runs ending at 3, 4, 5 give 1, 2 and 3. The 9 clashes with the 3 through prime 3, so the start moves to the 4 and the run has 3 timers. The total is 9.

**Why this example?** The clash is between timers that are not neighbours, which a neighbour check would miss.

### Brute force

From each start extend the run while the new timer is coprime to all before. With many ones that is 5 billion steps.

### Optimal

A calm run stays calm when shortened, so for each right end there is a leftmost good start, and it only moves right. A new number forbids any start at or before the last earlier place of each of its primes. Keep that place for every prime, take the maximum, and add the run length. A smallest prime factor table splits each number in about 20 steps at most.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dose-runs-with-no-shared-facto-run]]

The time complexity is O(A log log A + n log A) and the extra space is O(A).

Common mistake: letting the start jump backwards when a prime was last seen far to the left.

**Track the last place of every prime and the window never moves back.**

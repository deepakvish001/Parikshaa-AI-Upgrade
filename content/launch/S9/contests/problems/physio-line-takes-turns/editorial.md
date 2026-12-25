## Problem

**Order two squads that take turns so that the finishing minutes add up to as little as possible.**

```text
Input   Output
2 2     43
1 20
3 4
```

In sample 1 the squads are equal and the runners have the smaller total, so a runner starts.

## Understand The Problem

- The squads must alternate.
- Waiting time of earlier athletes counts in every later finishing minute.
- Squads that differ by two or more cannot alternate.

> **Note:** A time at place k is counted once for itself and once for each athlete after it.

## Coming Up With The Solution

### Example 1: two against two

Take wrestlers 2 and 9 and runners 4 and 5. Wrestlers total 11 and runners 9, so a runner starts: 4, 2, 5, 9. The finishing minutes are 4, 6, 11 and 20, with sum 41. Starting with a wrestler gives 2, 6, 15 and 20, with sum 43.

**Why this example?** The quickest athlete is a wrestler, yet a runner starts.

### Brute force

Try every order of all athletes. That is hopeless beyond about ten.

### Optimal

Inside a squad, shorter times come first, or swapping them helps. With one extra athlete that squad starts. With equal squads, pair the turns. Moving a squad from second to first changes each pair by one step, so the difference of the two orders is the difference of the squad totals.

## Writing The Solution

Read the input, call `totalFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:physio-line-takes-turns-run]]

The time complexity is O((n+m) log(n+m)) and the extra space is O(n+m).

Common mistake: letting the quickest single athlete decide who starts.

**Check a greedy choice by subtracting the two orders.**

## Problem

**Recover every bag's weight from the weights carried while its owner rested.**

```text
Input         Output
4 5           2 3 4 5
17 16 15 14
```

In sample 1 the notes without the coach's bag are 12, 11, 10 and 9. They add up to 42, which is 3 times 14.

## Understand The Problem

- Each note holds all kits but one, plus the coach's bag.
- Weights are whole numbers, at least 1.
- Notes that no weights can give lead to `-1`.

> **Note:** The sum of the notes can pass the 32-bit limit, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: three athletes with no coach bag

Take notes 9, 8 and 7 with c = 0. They add up to 24. Each bag is counted twice, so all bags weigh 12. The weights are 3, 4 and 5.

**Why this example?** Small numbers show how often each bag is counted.

### Brute force

Try each possible total of all bags and test it. The total can be near a hundred thousand billion, which is too many tries.

### Optimal

Remove c from each note. Every bag now appears in exactly n-1 notes, so their sum is (n-1) times the total S. If it does not divide, answer -1. Each weight is S minus the note without c. Any weight below 1 also means -1.

## Writing The Solution

Read the input, call `kitWeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kit-weights-from-carry-totals-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that a weight must be at least 1.

**Add all the equations together first.**

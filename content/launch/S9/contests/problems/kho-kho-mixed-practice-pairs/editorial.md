## Problem

**Count pairs of players whose schools differ and whose villages differ.**

```text
Input   Output
4       2
1 1
1 2
2 1
2 2
```

Of the 6 pairs, two share a school and two share a village, and none shares both. So 2 pairs remain.

## Understand The Problem

- Both conditions must hold.
- A pair is unordered.
- Ids only say who is equal to whom.

> **Note:** There can be about five billion pairs, so the total needs 64 bits.

## Coming Up With The Solution

### Example 1: three players, two alike

Players (1,1), (1,1), (2,2). All pairs: 3. Same school: 1. Same village: 1. Same both: 1. So 3 - 1 - 1 + 1 = 2.

**Why this example?** It shows that the twin pair is removed twice and must come back once.

### Brute force

Compare every two players. With 100000 players that is five billion checks.

### Optimal

Read players one at a time. Keep counts per school, per village and per (school, village). The new player pairs with all earlier ones, except the same school and the same village, and those with both were removed twice, so add them back.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-mixed-practice-pairs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to add back the pairs that share both.

**Count the bad pairs, and watch what you counted twice.**

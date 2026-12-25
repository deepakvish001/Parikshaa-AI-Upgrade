## Problem

**Count the connected groups whose balances can never all become zero.**

```text
Input       Output
5 4         1
1 1 0 2 3
1 2
2 3
1 3
4 5
```

The triangle 1, 2, 3 has total 2 and an odd loop, so it can be cleared. The pair 4, 5 has balances 2 and 3, and every move keeps their difference. So the answer is 1.

## Understand The Problem

- A move changes both ends of one bridge by the same 1.
- Groups never affect each other.
- Balances may pass through any values.

> **Note:** The sum on a long chain can reach 30000 times 10^9, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: a square and a triangle

A square of platforms 1, 2, 3, 4 with balances 1, 0, 1, 0 takes two colours: corners 1 and 3 against 2 and 4. The sums are 2 and 0, which differ, so it is stuck. A triangle with balances 1, 0, 1 has total 2, which is even, so it can be cleared.

**Why this example?** Both have total 2, yet only one can be cleared.

### Brute force

Treat each bridge as a vector with two ones and do whole-number elimination to see if the balances are a combination. It is cubic and useless for 30000 platforms.

### Optimal

Paint each group with two colours. If every bridge joins both colours, a move adds the same to both colour sums, so their difference never changes and must be 0. That is also enough: push each platform's balance along a spanning tree, leaves first. If the group has an odd loop, only the total's parity stays, and going around the loop moves 2 bags onto one platform, so an even total is enough.

## Writing The Solution

Read the input, call `stuckGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:footbridge-bag-balance-groups-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: judging the whole junction by one total, or testing only parity.

**On a graph, ask first whether it can be coloured with two colours.**

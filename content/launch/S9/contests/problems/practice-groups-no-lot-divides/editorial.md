## Problem

**Split the pahalwans into the fewest groups so that inside a group no lot number divides another.**

```text
Input         Output
5             4
12 3 4 2 12
```

The chain 2, 4, 12, 12 has four members that must all be separated, and four groups are enough.

## Understand The Problem

- Equal numbers divide each other.
- Divisibility carries on: if a divides b and b divides c, then a divides c.
- Only the number of groups is asked.

> **Note:** A chain gives a lower bound. The labelling by chain length reaches it, so the bound is the answer.

## Coming Up With The Solution

### Example 1: two branches under one number

Take the numbers 2, 6, 10, 30, 30, 7. The number 2 gets label 1, and 6 and 10 get label 2. The two copies of 30 get labels 3 and 4. The number 7 gets label 1. Four groups suffice.

**Why this example?** Two chains pass through different middle numbers and meet at 30, where the copies add up.

### Brute force

Sort, then for every pahalwan look at all earlier ones for the longest chain. It takes about 5 billion checks at the largest size.

### Optimal

In any chain all members need different groups. Now give each pahalwan the group numbered by the length of the longest chain ending at him. If two in one group had one dividing the other, the second would have a longer chain, which is impossible. So the answer is the longest chain. Keep `below[v]`, the best chain among proper divisors of v. For each present value, its chain is `below[v] + count[v]`; push it to all multiples. The multiples of all values up to V cost about V log V.

## Writing The Solution

Read the input, call `fewestGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:practice-groups-no-lot-divides-run]]

The time complexity is O(n + V log V), V the largest number and the extra space is O(V).

Common mistake: counting a repeated number only once, or pushing only to the nearest multiple.

**The fewest antichains equal the longest chain.**

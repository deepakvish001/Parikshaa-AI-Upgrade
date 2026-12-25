## Problem

**From the number of bouts, find the champion's losses, or say that the number is impossible.**

```text
Input    Output
3        1
4 2 7    0
4 2 6    -1
5 3 20
```

With 4 wrestlers and 2 lives, the three who left lost 6 bouts in all. A register of 7 leaves 1 loss for the champion.

## Understand The Problem

- A bout always has exactly one loser.
- A wrestler who left has exactly `k` losses, never more, because he fights no more.
- The champion is still in, so he has fewer than `k` losses.

> **Note:** The pairs may be chosen in any order, but the answer does not depend on that order at all.

## Coming Up With The Solution

### Example 1: two lives, three wrestlers

Take 3 wrestlers and 2 lives. Two of them must leave, so they give 4 losses. The champion may have 0 or 1 loss. So the tournament has 4 or 5 bouts, and a register that says 3 or 6 is wrong.

**Why this example?** It shows both ends of the range of possible registers.

### Brute force

Try every way of choosing pairs and winners. The number of ways grows so fast that only tiny cases finish, while `n` can be 10^9.

### Optimal

Count losses instead of bouts. Each bout adds exactly one loss. So `m` equals the losses of those who left, `(n - 1) * k`, plus the champion's losses `c`. Then `c = m - (n - 1) * k`. It is a real tournament only when `0 ≤ c < k`; every such `c` can be played out. The product can reach 10^18, so use 64-bit numbers.

## Writing The Solution

Read the input, call `championLosses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wrestling-bout-count-champion-run]]

The time complexity is O(1) a register and the extra space is O(1).

Common mistake: allowing `c = k`, or keeping the product in a 32-bit number.

**When every match gives one loss, count the losses.**

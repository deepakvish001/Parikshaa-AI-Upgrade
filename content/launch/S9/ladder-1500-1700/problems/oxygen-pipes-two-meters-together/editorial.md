## Problem

**Count the groups whose meters can never all reach their targets.**

```text
Input         Output
6 5           0
0 0 0 0 0 0
3 3 0 1 1 0
1 2
2 3
4 5
5 6
6 4
```

In group 1-2-3 the colours are +, -, + and the differences 3, 3, 0 give 3 - 3 + 0 = 0, so it works. Group 4-5-6 is a triangle with total 2, which is even, so it works too. So 0 groups are stuck.

## Understand The Problem

- One operation changes two neighbouring meters by the same amount.
- Groups never affect each other.
- A ward without pipes must already be correct.

> **Note:** Only the differences b - a matter.

## Coming Up With The Solution

### Example 1: a line and a triangle

On the line 1-2, differences 2 and 0 have an even total, yet every operation changes both by the same amount, so their gap stays 2. On a triangle with differences 2, 0, 0: do +1, -1, +1 on the three pipes and ward 1 rises by 2 alone.

**Why this example?** It shows that an odd cycle can move a change around and a line cannot.

### Brute force

Try every two-colouring of a group and check the sums. That takes 2 to the power of the group size.

### Optimal

Colour a group with + and - so that every pipe joins different colours, if possible. One operation adds 1 to one + ward and one - ward, so the sum of differences on + minus the sum on - never changes: it must be 0, and that is enough. If there is an odd cycle, one ward alone can be changed by 2, so only the parity of the total matters.

## Writing The Solution

Read the input, call `stuckGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:oxygen-pipes-two-meters-togeth-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: checking only that the total is even, or keeping sums in 32 bits.

**Find what every operation keeps the same, then check that it is enough.**

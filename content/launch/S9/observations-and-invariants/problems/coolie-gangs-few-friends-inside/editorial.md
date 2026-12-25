## Problem

**Split the coolies into `k` gangs so that everyone keeps at most `d // k` of his friends inside.**

```text
Input   Output
4 4 2   1 1 2 1
1 2
1 3
2 3
3 4
```

In `1 1 2 1` only coolie 3 is in gang 2. Every coolie meets the rule, and other answers are accepted too.

## Understand The Problem

- `d` is the number of friends of one coolie, and it differs from coolie to coolie.
- The gangs need not have equal sizes.
- Any correct split is accepted.

> **Note:** With fewer than `k` friends, `d // k` is 0, so such a coolie needs a gang with none of his friends.

## Coming Up With The Solution

### Example 1: a triangle and two gangs

Put three friends in one gang. Coolie 1 has 2 friends inside and may keep 1, so he moves to gang 2. Now coolies 2 and 3 have 1 friend inside and coolie 1 has none. The number of pairs inside fell from 3 to 1.

**Why this example?** It shows that one move can satisfy the two others as well.

### Brute force

Try all `k` choices for every coolie. That is `k^n` splits, which is only possible for about ten coolies.

### Optimal

Count the pairs of friends who share a gang. A coolie who breaks the rule has more than `d // k` friends inside. His `d` friends are spread over `k` gangs, so some gang holds at most `d // k` of them. Moving him there makes the count fall by at least 1. It can fall only `m` times, so the process ends, and it ends only when nobody breaks the rule.

## Writing The Solution

Read the input, call `makeGangs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coolie-gangs-few-friends-insid-run]]

The time complexity is O(n + m · D), D is the largest number of friends and the extra space is O(n + m).

Common mistake: placing each coolie once in the best gang. Friends placed later can spoil it.

**If every fix lowers one number, fixing bad spots must end in a good answer.**

## Problem

**Find the largest total after changing the colours of blocks of `k` neighbouring caps on a ring.**

```text
Input            Output
6 3              17
-4 1 2 -3 5 -6
```

With `n` = 6 and `k` = 3 the groups are athletes (1, 4), (2, 5) and (3, 6). Their red counts must be all even or all odd. All even gives 17, all odd gives 13.

## Understand The Problem

- Changing a cap twice does nothing, so only the set of red caps matters.
- The blocks go around the ring.
- We want many positive values and few negative ones.

> **Note:** The order of the whistles does not matter at all.

## Coming Up With The Solution

### Example 1: a ring of three with blocks of two

Take 3 athletes, `k` = 2 and cards -5, 6, 7. Every whistle changes two caps, so the number of red caps stays even. We cannot turn only the -5. We turn two cards, -5 and 6, and get 5 - 6 + 7 = 6, which is worse than 8 without any whistle. So the answer is 8.

**Why this example?** It shows a ring where one negative card can never be turned alone.

### Brute force

Try all sets of whistles with a search over colourings. There are up to 2^n colourings, hopeless for 10^5.

### Optimal

Let `g = gcd(n, k)` and group athlete `i` by `i mod g`. A block of `k` adds `k / g` athletes to every group, so all groups change parity together when `k / g` is odd, and none changes when it is even. These are also the only limits. So try the common parity even, and odd if allowed. In each group take all values positive; if the parity is wrong, give up the smallest absolute value twice. Add these losses.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flip-caps-around-the-running-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: grouping by `i mod k`, which forgets that the ring lets blocks wrap around.

**First find what no move can change, then take the best among the rest.**

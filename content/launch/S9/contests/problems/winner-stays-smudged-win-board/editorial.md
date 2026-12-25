## Problem

**Count the strength orders of a winner-stays-on queue that agree with a partly unreadable board of win counts.**

```text
Input            Output
6                96
1 0 -1 -1 0 -1
```

The winners' positions are 1 and 3, plus any choice of 4 and 6. Positions 2 and 5 give factors 1 and 4, and positions 4 and 6 give 1 + 3 and 1 + 5, so there are 4 times 4 times 6, which is 96.

## Understand The Problem

- Strengths are all different, so every bout has a clear winner.
- A position that reads -1 may have any count.
- Whole orders are counted, not sets of winners.

> **Note:** A pahalwan wins a bout only if he beats everyone before him, so the winners are exactly the running maximums.

## Coming Up With The Solution

### Example 1: three positions and an empty board

With 3 positions and nothing readable, position 1 is always a maximum. Positions 2 and 3 are each either a maximum, one way, or not, 1 and 2 ways. The total is 2 times 3, which is 6, all the orders.

**Why this example?** The empty board must give n factorial, which checks the factors.

### Brute force

Try all n factorial orders and simulate each. Beyond about ten pahalwans this is hopeless.

### Optimal

A champion at p with next champion q wins q - p bouts, or q - 2 at position 1, and others win 0. Build an order by ranking each new pahalwan among those before him: a champion has one choice, any other position i has i - 1. So go from the back. ways[p] is the weight of everything after a champion at p. A readable p has one target q, valid if no positive entry lies between, and the skipped factors are a ratio of factorials. A smudged p takes the running sum of all targets. After each p multiply the sum by p - 1 and add ways[p]; at a positive entry reset the sum to ways[p].

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:winner-stays-smudged-win-board-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a jump pass over a position that has a positive count.

**Count permutations by their running maximums with one factor per position.**

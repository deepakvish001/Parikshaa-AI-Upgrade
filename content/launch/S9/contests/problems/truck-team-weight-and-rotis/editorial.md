## Problem

**Choose a group of pahalwans with the most strength without passing the weight limit or the roti limit.**

```text
Input     Output
4 10 10   17
6 3 9
4 6 8
5 5 7
3 2 4
```

The first two pahalwans use exactly 10 grams of the weight limit and 9 of the 10 rotis, and no other fitting group is stronger.

## Understand The Problem

- Both limits must hold at the same time.
- The empty group is allowed.
- The totals need 64-bit integers.

> **Note:** The limits are huge, so a table over weight is impossible. The small number of pahalwans is the only handle.

## Coming Up With The Solution

### Example 1: two halves that need each other

Put pahalwans (3, 2, 5) and (4, 4, 6) in the first half and (2, 5, 4) and (5, 1, 7) in the second, with limits 8 and 6. The first pahalwan leaves weight 5 and 4 rotis, so the partner (5, 1, 7) fits and gives 12.

**Why this example?** The other partner is light enough but eats too much, so both limits have to be checked together.

### Brute force

Try all groups. With 32 pahalwans there are about 4 billion of them, far beyond the time limit.

### Optimal

Each half has at most 2^16 groups. For a first-half group with weight w and r rotis we need the best strength among second-half groups with weight at most W - w and rotis at most R - r. That is a question with two bounds. Handle the first-half groups from heaviest to lightest, so the remaining weight only grows. Each time it grows, insert the newly allowed second-half groups into a Fenwick tree ordered by rotis that keeps maximums. Then ask for the prefix maximum up to R - r. Building the lists by merging keeps them sorted by weight.

## Writing The Solution

Read the input, call `bestStrength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:truck-team-weight-and-rotis-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: sorting by weight and keeping one running maximum, which forgets the rotis.

**Split, sort on one bound, and let a data structure carry the other.**

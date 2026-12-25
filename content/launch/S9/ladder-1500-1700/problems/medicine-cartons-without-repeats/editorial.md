## Problem

**Count the ways to cut the belt into cartons of at least L strips with no medicine twice.**

```text
Input         Output
6 2           3
1 2 3 1 2 4
```

With medicines 1 2 3 1 2 4 and L equal to 2 there are three packings. Every carton that holds both 1s is forbidden.

## Understand The Problem

- Cartons are blocks in belt order.
- A carton needs at least L strips.
- The count is printed modulo 1000000007.

> **Note:** A repeat that happened earlier keeps blocking later strips.

## Coming Up With The Solution

### Example 1: a repeat inside

Take 1 2 2 3 1 4 with L equal to 1. No carton may hold both 2s, so there is always a cut between them. The left part 1 2 has 2 packings. The right part 2 3 1 4 has all different medicines, so 8 packings. In total 16.

**Why this example?** The middle repeat splits the problem, and the two 1s never meet because of that cut.

### Brute force

Try all sets of cuts. There are two to the power n minus 1 of them.

### Optimal

Let `ways[i]` count the first `i` strips. The last carton is strips `j+1` to `i`. It is long enough if `j ≤ i - L`. It has no repeat if `j` is at least `low`, the largest earlier position of any medicine that shows up again up to `i`. When strip `i` arrives, raise `low` to the last place where its medicine was seen. Then `ways[i]` is the sum of `ways` from `low` to `i - L`, read from prefix sums.

## Writing The Solution

Read the input, call `countPackings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:medicine-cartons-without-repea-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: setting `low` from the current medicine alone, so it moves back.

**When the valid starts form a range that only slides right, prefix sums finish the DP.**

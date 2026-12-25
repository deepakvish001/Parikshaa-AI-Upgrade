## Problem

**Find the largest total at most `c` from parcels on non-neighbouring shelves of a round rack.**

```text
Input     Output
4 12      10
9 6 1 8
```

Only two pairs of shelves are allowed on a circle of 4. The pair with weight 14 is too heavy, so the answer is 10.

## Understand The Problem

- The rack is a circle, so shelf `n` and shelf `1` cannot both be taken.
- Weights are huge, so a table indexed by weight is impossible.
- Taking nothing is allowed, so the answer is never negative.

> **Note:** The neighbour rule makes the number of valid sets much smaller than `2^n`, but 48 shelves still have about ten billion of them.

## Coming Up With The Solution

### Example 1: a circle of five

Take the weights 8, 3, 2, 7, 5 and `c = 14`. Shelves 1 and 4 give 15, too heavy. Shelves 2 and 4 give 10, shelves 3 and 5 give 7, shelves 1 and 3 give 10 and shelves 2 and 5 give 8. Shelves 1 and 5 are neighbours, so their 13 is not allowed. The answer is 10.

**Why this example?** It shows the wrap-around pair, which is the easiest rule to forget.

### Brute force

Try every valid set, shelf by shelf. For 48 shelves that is about ten billion sets.

### Optimal

Cut the circle into two arcs of about 24 shelves. An arc has only about 121 thousand valid sets. The arcs touch at two places: the middle cut and the join between shelf `n` and shelf `1`. So for each set remember whether its first and last shelf are taken, which gives four groups. Join a left group with a right group only when no touching pair is taken. Keep every group sorted and use two pointers for the largest sum up to `c`.

## Writing The Solution

Read the input, call `bestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-rack-no-neighbour-load-run]]

The time complexity is O(F(n/2) · n), F grows like 1.618^m and the extra space is O(F(n/2)).

Common mistake: Handling only one of the two places where the arcs touch.

**When you split, write down every rule that crosses the cut and keep just enough to check it.**

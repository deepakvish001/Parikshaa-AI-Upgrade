## Problem

**Choose the sequence of sibling parts so that the floor needed is smallest.**

```text
Input     Output
4         9
1 2 3 6
1 1 3
```

Part 3 has peak 9 and leaves 3, part 2 has peak 2 and leaves 2, so part 3 goes first.

## Understand The Problem

- A finished child stays on the floor until its parent is made.
- The parent needs its own area while all its children still lie there.
- Siblings are done whole, one after another.

> **Note:** The floor can reach about 4·10^13.

## Coming Up With The Solution

### Example 1: two children

Let child A have peak 10 and leave 2, and child B have peak 8 and leave 7. A then B needs 10. B then A needs 7 + 10 = 17.

**Why this example?** The child that leaves little after a high peak should come early.

### Brute force

Try every order of the children at every part. It is factorial in the number of children.

### Optimal

Work from the leaves up, which means from part n down to 1 since parents have smaller numbers. For a part, each child has a peak `p` and leaves `s`. Compare two neighbours A and B: `max(pA, sA + pB)` against `max(pB, sB + pA)`. The first is no larger when `pA − sA ≥ pB − sB`. So sort the children by `p − s`, largest first. Walk them, keeping the area held, and finally add the part's own area.

## Writing The Solution

Read the input, call `leastFloor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toran-workshop-least-floor-spa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by the peak alone.

**Do first what needs much and leaves little.**

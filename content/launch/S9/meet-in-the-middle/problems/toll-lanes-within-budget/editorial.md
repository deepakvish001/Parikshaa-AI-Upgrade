## Problem

**Count the right-or-down routes whose total toll is at most `B`.**

```text
Input    Output
3 3 12   4
1 2 3
4 5 1
2 1 3
```

A 3 by 3 grid has 6 routes. Checking them one by one, four cost 12 or less.

## Understand The Problem

- A route always has `h + w - 2` steps.
- Tolls are huge, so a table indexed by cost is impossible.
- Each crossing on a route is paid once, the middle one too.

> **Note:** The count can pass 35 billion, so keep it in a 64-bit number.

## Coming Up With The Solution

### Example 1: a two by three grid

Take rows `2 1 4` and `3 5 1` with `B = 9`. There are 3 routes. After 1 step a route is at the cell with 1 or the cell with 3. The first halves cost 3 and 5. From the cell with 1, the second halves cost 4+1 = 5 and 5+1 = 6. From the cell with 3 the only second half costs 6. The totals are 8, 9 and 11, so 2 routes fit.

**Why this example?** It shows that routes are grouped by the middle cell, and halves from different cells never join.

### Brute force

Walk every route. A 20 by 20 grid has about 35 billion of them.

### Optimal

Stop every route after half of its steps. It then stands on one anti-diagonal, and it uses exactly one cell of it, so nothing is counted twice. From the top-left corner, keep for each cell the costs of all ways to reach it. From the bottom-right corner, keep the costs of the remaining part without the cell itself. Each side has at most 524288 entries. For each middle cell, sort both lists and count pairs with sum at most `B` using two pointers.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toll-lanes-within-budget-run]]

The time complexity is O(2^((h+w)/2) · (h+w)) and the extra space is O(2^((h+w)/2)).

Common mistake: Joining halves that end at different cells, or paying the middle toll twice.

**In a grid, the middle of every path lies on one short line, so split there.**

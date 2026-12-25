## Problem

**Find the row of codes after `t` steps of "each becomes the XOR of its neighbours".**

```text
Input     Output
4 11      0 1 0 1
1 0 0 0
```

The single 1 walks, splits and comes back. After 6 seconds the row is as at the start, so 11 seconds give the row of second 5.

## Understand The Problem

- All towers change at the same moment.
- A missing neighbour counts as 0.
- The rule is linear: rows can be combined with XOR before or after the steps.

> **Note:** `t` can be 10^18, so no solution can go second by second.

## Coming Up With The Solution

### Example 1: a ring first, then the ends

On a ring, call one step "left XOR right". Two steps give `left2 XOR right2`, because the middle term appears twice and cancels. For a row 9, 4 we build the ring 0, 9, 4, 0, 4, 9. The two zeros stay zero, because their two neighbours are always equal.

**Why this example?** It shows why the zeros are needed between the two copies.

### Brute force

Simulate one second at a time. That is `n · t` steps, far too slow.

### Optimal

On a ring, one step is the XOR of the shifts by -1 and +1. Squaring it under XOR removes the middle term, so `2^j` steps are the XOR of the shifts by `-2^j` and `+2^j`. For the ends, make the ring `0, row, 0, reversed row` of length `2n + 2`. It stays mirrored, so the zeros stay zero and the row part behaves exactly like the real row. Apply one jump for each set bit of `t`.

## Writing The Solution

Read the input, call `afterSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stadium-lamp-towers-after-many-run]]

The time complexity is O(n log t) and the extra space is O(n).

Common mistake: jumping on the straight row and treating outside positions as 0; light bounces at the ends.

**Linear XOR rules jump by powers of two, and mirrors remove the ends.**

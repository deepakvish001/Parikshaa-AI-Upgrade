## Problem

**Add, over all pairs of runners, the points of the first gate where the pair parts.**

```text
Input       Output
5           18
1 2 3 5 6
```

Gate 0 gives 6 pairs worth 1. The odd codes then give 2 pairs worth 2 and 1 pair worth 4. The even codes 2 and 6 part at gate 2 for 4. The sum is 18.

## Understand The Problem

- Gate `g` looks at bit `g`, and bit 0 comes first.
- Only the first parting counts; higher bits do not matter after it.
- Equal codes add nothing.

> **Note:** With 80000 runners there are about 3.2 billion pairs, so pairs must be counted in bunches.

## Coming Up With The Solution

### Example 1: four codes in a row

Take the codes 0, 1, 2, 3. Gate 0 sends 0 and 2 left, 1 and 3 right: 4 pairs worth 1. Inside {0, 2}, gate 1 parts 1 pair worth 2. Inside {1, 3}, gate 1 parts 1 more pair worth 2. The total is 8, and all 6 pairs are counted once.

**Why this example?** It shows that after a split the two halves never meet again, so no pair is counted twice.

### Brute force

Take every pair and test the gates from 0 up. This is up to 3.2 billion pairs, much too slow.

### Optimal

Keep groups of runners that are still together. At gate g, split a group into left (bit 0) and right (bit 1). Every left runner parts here from every right runner, so add left times right times 2^g. Continue inside each half. Each runner is looked at once per gate, so the work is 30 times n.

## Writing The Solution

Read the input, call `splitScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-first-parting-gate-run]]

The time complexity is O(30 · n) and the extra space is O(30 · n).

Common mistake: keeping the total in a 32-bit number. It can be far above that limit.

**Count pairs at the moment they separate, not one by one.**

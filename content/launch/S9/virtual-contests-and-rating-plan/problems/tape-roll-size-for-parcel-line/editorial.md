## Problem

**Pick the roll length that makes rolls plus holder cheapest, and report the total and the length.**

```text
Input   Output
3 1 2   18 3
2 3 2
```

Lengths from 3 to 7 give totals 18, 23, 22, 26 and 22. The smallest is at length 3.

## Understand The Problem

- `a[i]` is used in one piece, so leftover tape is wasted.
- `F` is a fee per roll; `H` is paid per metre of roll size, once.
- The total length S is small, at most 200000.

> **Note:** The total is not monotone in L and has many local dips, so binary and ternary search fail.

## Coming Up With The Solution

### Example 1: a longer roll that does not help

Parcels need 4, 3, 4. With L = 5 each parcel takes a new roll: 3 rolls. With L = 6 it is still 3 rolls, only dearer. With L = 7 the first two share a roll: 2 rolls.

**Why this example?** Rolls change only at some lengths, so the total jumps.

### Brute force

For each of up to 200000 lengths, walk all 100000 parcels: 20 billion steps.

### Optimal

Mark every parcel end on a line of length S and store, for each position, the last end at or before it. A roll starting at position p ends at the stored value of p + L. So one length costs one step per roll. Two rolls in a row together use more than L, so there are at most about 2S / L rolls. Summed over all L this is about S log S.

## Writing The Solution

Read the input, call `bestRoll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tape-roll-size-for-parcel-line-run]]

The time complexity is O(S log S) and the extra space is O(S).

Common mistake: Using the total divided by L as the number of rolls. It ignores the wasted tape.

**When the block count shrinks as L grows, trying every L is cheap.**

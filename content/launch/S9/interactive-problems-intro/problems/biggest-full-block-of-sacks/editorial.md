## Problem

**Find the largest full block anchored at the bottom-left of a staircase of sacks, within `R + C` questions.**

```text
Input       Output
5 6         12 3
6 4 4 1 0
```

The row lengths are 6, 4, 4, 1, 0. Rows times length gives 6, 8, 12, 4, 0, so the best is 12 with 3 rows.

## Understand The Problem

- A question tells you about one place only.
- A block of `k` rows can be only as wide as row `k`.
- The limit is the sum of the sides, not their product.

> **Note:** The size can reach `10^10`, more than 32 bits.

## Coming Up With The Solution

### Example 1: a stack with four rows

Take 4 rows, 5 columns, lengths 5, 3, 3, 1. Row 1: column 5 is full, size 5. Row 2: columns 5 and 4 are empty, column 3 is full, size 6. Row 3: column 3 is full at once, size 9. Row 4: columns 3 and 2 are empty, column 1 is full, size 4. The answer is 9 with 3 rows.

**Why this example?** It shows that the pointer never goes back to the right.

### Brute force

Count every row place by place, up to `R * C` questions. Even a binary search in every row needs about `17 * R`, too many here.

### Optimal

The block with `k` rows is `k` times the length of row `k`, so we need the end of every row. Lengths never grow upwards. So the end of row `r` is at or left of the end of row `r - 1`. Keep a column `c`, starting at `C`. While the place `(r, c)` is empty, lower `c`. Every empty answer removes one column for good, and every full answer finishes one row. That is at most `R + C` questions. Keep the best size and change it only when strictly larger.

## Writing The Solution

Read the input, call `biggestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-full-block-of-sacks-run]]

The time complexity is O(R + C) and the extra space is O(1).

Common mistake: searching each row from scratch and forgetting what the row below already told you.

**In a staircase, one pointer that never turns back traces the whole edge.**

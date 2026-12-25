## Problem

**Turn a long ledger into an item by day table with row and column totals.**

```text
Input         Output
2 3           item,mon,tue,plates,money
idli 10       dosa,-,2,2,60
dosa 30       idli,4,-,4,40
mon idli 5    TOTAL,4,2,6,100
tue dosa 2
mon idli -1
```

The two idli lines of Monday add to 4; dosa has no Monday line, hence the dash.

## Understand The Problem

- Days keep the order of first appearance.
- Items are sorted by name.
- A dash means no line, not a sum of zero.

> **Note:** `cell[i, j]` in POSIX awk is one array with a joined key; `(i, j) in cell` asks for that key without creating it.

## Coming Up With The Solution

### Example 1: Tea that came back

Ledger: mon tea 6, mon tea -6, tue tea 1. The Monday cell becomes 6, then 0, and the key exists, so it prints `0`. The row is `tea,0,1,1` followed by its money.

**Why this example?** It shows a zero that must not turn into a dash.

### Brute force

One pass over the ledger for every cell means items times days readings of thousands of lines.

### Optimal

Load the prices, then in a single pass add each line into its cell, its item total, its day total and the grand totals, remembering new days in a list. In `END`, print the header from that list, build one line per item and pipe it to `sort`. Close the pipe: only then has `sort` written its rows, so the total line lands below them.

## Writing The Solution

Read the input, call `grid`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + e + items * days) and the extra space is O(items * days).

Common mistake: Testing `if (cell[i, d])` to choose the dash also hides zero sums.

**Ask whether the key exists, not whether its value is true.**

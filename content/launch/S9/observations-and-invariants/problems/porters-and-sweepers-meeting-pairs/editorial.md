## Problem

**Count the pairs of workers who can stand on the same tile at the same second.**

```text
Input   Output
3 4 4   6
P 1 1
P 2 2
S 3 3
S 1 1
```

All four workers start on tiles of one colour. The two porters can meet. The two sweepers agree in row parity and column parity, so they can meet. Each porter can meet each sweeper, so there are 1 + 1 + 4 = 6 pairs.

## Understand The Problem

- A porter moves to a side tile, a sweeper to a corner tile.
- Nobody may stand still, so the second number matters.
- You choose the steps and the second.

> **Note:** `R` and `C` only promise that every worker always has a step to take. They do not change the count.

## Coming Up With The Solution

### Example 1: two porters and two sweepers

Take porters on (1,1) and (3,1), and sweepers on (1,2) and (2,3). The porters both have an even sum, so they meet. The sweepers have (row mod 2, column mod 2) equal to (1,0) and (0,1), so they never meet. All 4 porter and sweeper pairs meet. Total 5.

**Why this example?** The two sweepers share a colour and still never meet, which is the trap here.

### Brute force

For each pair, search every pair of positions the two can reach together. Even a single check is huge on a large floor, and there are over a billion pairs.

### Optimal

A porter changes row plus column by 1, so his colour flips each second. Two porters meet exactly when they start on one colour. A sweeper changes the row by 1 and the column by 1, so two sweepers meet exactly when both row parity and column parity agree. A sweeper's colour never changes, while a porter's flips, so you can pick a late second of the right parity: every mixed pair meets. Count each group while reading the workers.

## Writing The Solution

Read the input, call `meetingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porters-and-sweepers-meeting-p-run]]

The time complexity is O(k) and the extra space is O(1).

Common mistake: using one chessboard colour for both kinds of worker.

**First ask what a move can never change, then group by it.**

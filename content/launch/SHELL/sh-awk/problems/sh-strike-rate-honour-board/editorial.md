## Problem

**Which batters make the board, what are their strike rates and who is the fastest?**

```text
Input         Output
Aman 30 20    Aman        | 150.00
Bina 8 6      Charu       | 112.50
Charu 18 16   listed 2
              best Aman
```

Aman's rate is 30 * 100 / 20 = 150 and Charu's is 112.5. Bina is left out with 6 balls.

## Understand The Problem

- The limit is on balls, not on runs.
- A batter with zero balls must never be divided.
- `%-12s` pads the name on the right and `%7.2f` pads the number on the left.

> **Note:** `printf` adds no newline by itself; write `\n`.

## Coming Up With The Solution

### Example 1: A tight finish

Take `Kiran 24 12`, `Lata 40 20`, `Manu 50 9`. Kiran is listed with 200.00. Lata is listed with 200.00 too, which is not strictly greater, so Kiran stays best. Manu has 9 balls and is skipped. The board ends with `listed 2` and `best Kiran`.

**Why this example?** It has a tie and a batter just under the limit.

### Brute force

A shell loop could test each row, but the shell only divides whole numbers, so two decimals need extra arithmetic and are easy to get wrong.

### Optimal

Put the condition `$3 >= 10` before the block. Inside, compute the rate, print the row with `printf`, count it and update the best only on a strictly higher rate. Start the best name as `none` in `BEGIN`; if no row passes, `END` prints it unchanged.

## Writing The Solution

Read the input, call `board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Using `>` for the ball limit, `>=` for the best, or comparing runs instead of rates.

**Pattern to filter, `printf` to shape, `END` to summarise.**

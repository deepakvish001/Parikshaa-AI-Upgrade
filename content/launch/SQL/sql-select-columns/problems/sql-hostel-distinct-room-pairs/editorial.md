## Problem

**List each occupied room once, by its block and number.**

In the first sample five residents live in three rooms, so there are three rows.

## Understand The Problem

The table has one row for each resident. Roommates repeat the same `block` and `room_no`. A room needs both values: the number alone repeats from block to block.

> **Note:** `DISTINCT` is not a function on the first column. It applies to the whole row that you select.

## Coming Up With The Solution

Select `block` and `room_no`. Every roommate gives the same pair again. `DISTINCT` keeps one copy of each pair, and two pairs are equal only when both values match.

**Why this example?** Take room 101 in block `A` and room 101 in block `B`. The answer has two rows. A method that looks only at the number would give one.

## Writing The Solution

Write `SELECT DISTINCT block, room_no` and `FROM residents`. Do not select `name`: then each roommate would count as a different row. The second tab groups by both columns, a tool you will learn later.

[[code-tabs]]

## Testing / Reflection

One room with four residents gives one row. Two blocks with rooms 1 and 2 give four rows. An empty hostel gives nothing.

**Time complexity:** one scan of `residents`, and a temporary sorted index to spot repeated pairs, about `O(n log k)` for `n` residents and `k` rooms. An index on `(block, room_no)` would avoid it.

**Remember:** select exactly the columns that identify one thing, then use `DISTINCT`.

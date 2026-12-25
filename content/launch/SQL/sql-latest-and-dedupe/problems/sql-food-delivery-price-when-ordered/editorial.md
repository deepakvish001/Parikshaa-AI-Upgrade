## Problem

Attach to each order line the price that was in force at that second.

## Understand The Problem

This is an as-of join: the two tables share the dish, but the time condition is "the latest one not after". 4 cases need care: several changes on one day, 2 entries with one timestamp, an order before the first price, and a price that is NULL.

**Why this example?** Dish 10 changes price between 2 orders, so a join on the dish alone would be wrong.

> **Note:** The timestamps are text in one fixed format, so comparing them as text compares them as time.

## Coming Up With The Solution

Start from the order lines, since every line must appear once. `LEFT JOIN` each to all rows of its dish with `effective_from <= ordered_at`. A line now has 0 or more candidates; with 0 it survives with NULL.

Then pick one candidate per `line_id`: newest time first, then largest `price_id`. Picking by `MAX(effective_from)` alone leaves both rows of a tie.

A NULL price is a real answer ("off the menu"), so it must be allowed to win.

## Writing The Solution

The first tab follows this. The second turns the history into ranges from one change to the next and joins each line to its range.

[[code-tabs]]

## Testing / Reflection

Test an order one second before a change and exactly at it, a tie on the timestamp, a late entry with an old date, and a dish with no price.

**Time complexity:** with `L` lines and `c` candidate prices per line, ranking is `O(Lc log(Lc))`.

> **Note:** On large data, an index on `(item_id, effective_from)` keeps the join from scanning the whole history.

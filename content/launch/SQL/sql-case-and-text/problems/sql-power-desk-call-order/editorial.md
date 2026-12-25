## Problem

**List all bills by urgency: disconnect, overdue, due, paid, and unchecked ones last.**

## Understand The Problem

Nothing is filtered or calculated. The whole task is the order of the rows.

> **Note:** SQL sorts text letter by letter. It does not know that overdue is more urgent than due.

- Second key: `amount`, large to small.
- Third key: `bill_id`, small to large.

## Coming Up With The Solution

1. One `due` and one `overdue` bill. **Why this example?** Alphabetical order gives the wrong one first.
2. A bill whose status is NULL. **Why this example?** SQLite puts NULL first in an ascending sort, but the desk wants it last.

The fix is to sort by a number that we invent. `CASE status` turns each word into its place, from 1 to 4, and `ELSE 5` sends everything else, including NULL, to the end. The `CASE` lives in `ORDER BY`, so it does not appear in the output.

A tempting wrong turn is to leave out `ELSE`. The unchecked bills then get NULL and jump to the top of the call list.

## Writing The Solution

The first tab writes the ranks inside `ORDER BY`. The second keeps them in a small CTE and joins it; this is handy when the same order is used in many places.

[[code-tabs]]

## Testing / Reflection

In the first sample the ranks are 4, 2, 1 and 2. Bill 3 comes first, then bills 4 and 2 by amount, then bill 1.

**Time complexity:** one scan and a sort on three keys, `O(N log N)`. An index on `status` cannot give this order, because we sort by a computed value.

**When the alphabet is not your order, sort by a number you choose.**

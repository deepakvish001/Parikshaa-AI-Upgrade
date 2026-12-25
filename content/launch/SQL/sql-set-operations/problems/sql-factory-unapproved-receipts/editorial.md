## Problem

**Find the supplier, part and revision combinations that were received but are not approved.**

## Understand The Problem

- The match is on 3 columns together.
- Only rows with `status = 'approved'` count.
- The revision can be NULL, and NULL must match NULL here.

## Coming Up With The Solution

**Why this example?** A part with no revision is approved as `(3, 'WSH-01', NULL)` and received the same way. It must not be reported.

A `NOT EXISTS` with `a.revision = r.revision` fails here, because `NULL = NULL` is not true. The part looks unapproved.

The task is "rows of one list that are not in another". **That is `EXCEPT`, and `EXCEPT` treats two NULLs as equal.** It also returns each row once.

> **Note:** Set operators compare whole rows and treat NULL as equal to NULL. The `=` operator does not. SQLite's `IS` does.

## Writing The Solution

Take the 3 columns from `receipts`, subtract the same 3 columns of the approved rows, and order the result. The filter on `status` belongs to the second query only. The second tab uses `NOT EXISTS` with `IS`, and needs `DISTINCT`.

[[code-tabs]]

## Testing / Reflection

In the first sample, there are 5 distinct received rows. The approved list removes 3 of them: `(1, 'GSK-10', 'A')`, `(1, 'BLT-08', 'B')` and `(2, 'GSK-10', 'A')`. What remains is `(1, 'PIN-02', NULL)` and `(2, 'BLT-08', 'B')`.

**Time complexity:** both lists are scanned once and sorted or indexed to compare them, about `O((a + r) log(a + r))` for `a` approvals and `r` receipts.

> **Note:** Before using `=` on a column that can be NULL, ask what a NULL should match.

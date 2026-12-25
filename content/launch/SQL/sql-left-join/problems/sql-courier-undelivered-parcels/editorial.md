## Problem

**List live parcels that have no delivered scan.**

## Understand The Problem

We are looking for something that is **missing**. A `WHERE` clause can only test rows that exist, so we first make the missing match visible.

## Coming Up With The Solution

**The key idea: `LEFT JOIN` only the delivered scans, then keep parcels where none joined.**

A small case: a parcel has a pickup scan, a failed scan and then a delivered scan. **Why this example?** If we join all scans and keep rows that are not `'delivered'`, the pickup row survives and the parcel is listed by mistake. With the type inside `ON`, only the delivered scan can match, so the parcel has a match and drops out.

To test for no match, check `s.scan_id IS NULL`. A primary key is never NULL in a real row.

> **Note:** Do not test `received_by`. A real delivery can have it empty.

## Writing The Solution

Join, filter cancelled parcels in `WHERE`, then sort. `NOT EXISTS`, in the other tab, says the same thing directly.

[[code-tabs]]

## Testing / Reflection

In the sample, parcel 1 was delivered, so it is out. Parcel 2 only failed, and parcel 3 was never scanned, so both stay. Parcel 4 is cancelled.

**Time complexity:** with an index on `scans.parcel_id`, one lookup for each parcel, about `O(P log S)`, plus sorting.

> **Note:** `NOT IN` is risky here. One NULL `parcel_id` in the subquery makes it return no rows at all.

**Common mistakes:** testing a nullable column for "no match", filtering the scan type after the join, and `NOT IN` over a column with NULL.

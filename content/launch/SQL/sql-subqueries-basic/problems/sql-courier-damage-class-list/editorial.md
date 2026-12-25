## Problem

**List each rider who had at least 1 damaged parcel complaint in November, once.**

## Understand The Problem

We print only rider details. The `complaints` table just decides who gets in.

- One rider can have many complaints, but appears once.
- `raised_at` has a time, so 30 November lasts until `23:59`.

## Coming Up With The Solution

**First build the set of guilty rider ids, then ask each rider: are you in this set?** That is `IN` with a subquery.

Take a rider with 3 damaged complaints. **Why this example?** A join makes 3 rows for this rider, while `IN` only asks yes or no, so the rider comes once.

For the dates, use a half open range: from `'2026-11-01'` up to, but not including, `'2026-12-01'`.

> **Note:** `BETWEEN '2026-11-01' AND '2026-11-30'` loses the last day, because `'2026-11-30 10:00'` sorts after `'2026-11-30'`.

## Writing The Solution

The first tab uses `IN`. The second joins and then removes repeats with `DISTINCT`. Keeping `rider_id` in the output matters there, or 2 riders with one name would merge.

[[code-tabs]]

## Testing / Reflection

On the sample, the inner query gives only rider 1, so only Meena is printed.

> **Note:** `rider_id = (subquery)` looks fine on small data, but SQLite silently takes only the first row. Use `IN` when the subquery can give many values.

A NULL id inside the list is harmless for `IN`: it simply matches nobody.

**Time complexity:** one scan of `complaints` to build the set, then a lookup per rider and a sort: about `O(C + R log R)`.

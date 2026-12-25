## Problem

**For 16 November, list everyone who is not marked absent, including the unmarked students.**

## Understand The Problem

SQL has three answers to a condition: true, false and unknown. Any comparison with NULL is unknown, and `WHERE` keeps only the true rows.

> **Note:** `status <> 'A'` does not mean "everything except `A`". It also loses every NULL, without any warning.

## Coming Up With The Solution

Take each kind of status. `P` and `L` pass `status <> 'A'`. `A` fails it. NULL gives unknown, so we add `OR status IS NULL`.

The date test must apply to both sides, so the two status tests sit in brackets.

**Why this example?** An unmarked row from 17 November shows up if the brackets are left out.

## Writing The Solution

The other tabs use `COALESCE(status, '') <> 'A'` and SQLite's `status IS NOT 'A'`, which treats NULL as an ordinary value.

[[code-tabs]]

## Testing / Reflection

On the first sample, roll numbers 1 and 3 are listed. Roll 2 is absent, and the last two rows are from another day.

**Time complexity:** the primary key starts with `att_date`, so SQLite can jump to that day and read only its `m` rows, already in `roll_no` order: `O(log n + m)`. Without the index it would scan all `n` rows and sort.

**Common mistakes:** forgetting NULL, keeping only `P` (and losing `L`), and missing brackets.

**Whenever you write `<>`, ask what should happen to NULL.**

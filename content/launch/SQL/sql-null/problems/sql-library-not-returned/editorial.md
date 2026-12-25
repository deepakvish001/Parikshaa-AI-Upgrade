## Problem

**List the overdue loans that are still out on 1 December 2026, oldest due date first.**

## Understand The Problem

"Not returned" is stored as a missing value: `returned_on` is NULL. NULL means "no value", so it is not equal to anything, not even to another NULL.

> **Note:** `returned_on = NULL` gives "unknown" for every row, and `WHERE` keeps only true rows. The result is always empty, with no error.

## Coming Up With The Solution

The test for a missing value is `IS NULL`. The second condition is `due_on < '2026-12-01'`, which leaves out books due that very day.

**Why this example?** A book returned three weeks late was overdue once, but it is back now, so `IS NULL` rightly drops it.

## Writing The Solution

The second tab replaces NULL with a marker word using `COALESCE`, then compares. `IS NULL` is the clearer choice.

[[code-tabs]]

## Testing / Reflection

On the first sample, loans 1 and 3 remain. Loan 2 has a return date and loan 4 is due later.

**Time complexity:** one pass over the `n` loans, `O(n)`, then `O(k log k)` to sort the `k` results by date and id. An index on `due_on` can reduce both.

**Common mistakes:** `= NULL`, `<=` instead of `<`, counting late returns as open, and sorting by `loan_id`.

**Ask "is it missing?" with `IS NULL`, never with `=`.**

## Problem

Many signups can belong to one email. Keep the best one for each and say how many there were.

## Understand The Problem

2 jobs are mixed here: deciding which rows are the same person, and deciding which of them survives. Do them one after the other.

**Why this example?** Asha shows that verification beats age, Bala shows that age decides when nobody is verified, and Chitra shows a group of one.

> **Note:** `TRIM` and `LOWER` are needed together. A trailing space is invisible on screen but makes a different string.

## Coming Up With The Solution

In a first step, compute the normalised email and turn `is_verified` into a clean 0 or 1. Rows with no usable email leave here; `TRIM(email) <> ''` also removes NULL, because a comparison with NULL is never true.

Then rank inside each email. The 3 rules of the statement become the 3 sort keys of `ROW_NUMBER()`, in the same order. Because `signup_id` is unique, the order is total and exactly one row gets number 1.

A `GROUP BY` with `MIN(created_at)` cannot do this alone: it gives the earliest time, not the row that should win.

## Writing The Solution

The first tab ranks and counts with window functions. The second groups first and then fetches the winner with a subquery.

[[code-tabs]]

## Testing / Reflection

Test spaces on both sides, capital letters, NULL and blank emails, NULL beside 0 in `is_verified`, 2 signups in the same second and an imported old row with a big id.

**Time complexity:** one scan and one sort of `N` signups, so `O(N log N)`.

> **Note:** Never use the id as a stand-in for time unless the schema promises it.

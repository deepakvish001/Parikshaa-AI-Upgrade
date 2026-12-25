## Problem

**Cut the eligible accounts, richest first, into four nearly equal lists.**

## Understand The Problem

First decide who is in the line: open accounts with a known balance. Then fix one order, with `account_no` breaking equal balances, so two officers never get a different split.

> **Note:** Ten accounts give lists of 3, 3, 2 and 2. The remainder goes to the earliest lists, one each.

## Coming Up With The Solution

**Why this example?** Seven eligible accounts and one closed one. Seven gives 2, 2, 2, 1, so the closed account must not take the last seat.

SQL has `NTILE(4)` for exactly this cut. It follows the bigger-first rule and, with three rows, gives lists 1, 2 and 3.

## Writing The Solution

Filter in `WHERE`, which runs before window functions, then call `NTILE(4)` with the full ordering. The second tab does the arithmetic by hand with `ROW_NUMBER()` and the total count.

[[code-tabs]]

## Testing / Reflection

Dry run on the first sample: the closed account is removed, seven rows remain, and the list sizes are 2, 2, 2 and 1.

**Time complexity:** one scan and one sort of the eligible rows, `O(N log N)`.

> **Note:** `NTILE` splits by position, not by value. Two equal balances can land in different lists, which is why the tie-break matters.

**Common mistakes:** filtering after `NTILE`, so closed accounts occupy places; using `(position - 1) * 4 / total + 1`, which puts the extra rows in different lists; ordering by balance alone.

**Follow-up:** for a split inside every branch, add `PARTITION BY` and each branch is cut separately.

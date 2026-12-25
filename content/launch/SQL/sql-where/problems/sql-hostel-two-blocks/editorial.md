## Problem

**Show the name and block of every student who lives in block B or block D.**

In the sample, Binod (block B) and Charu (block D) are listed. Asha and Dev live in block A, so they are not.

## Understand The Problem

`WHERE` looks at one row at a time. A row has exactly one block, so the question for each row is: is this block B, **or** is it D?

> **Note:** In English we say "blocks B and D", but in SQL this is `OR`. `block = 'B' AND block = 'D'` asks one value to be two things, so it returns nothing.

## Coming Up With The Solution

Think of students in blocks A, B, C, D and E. Only B and D must stay.

**Why this example?** C sits between B and D. A range or a rule like "not A" lets C slip in, so this case catches both.

## Writing The Solution

Write two comparisons joined by `OR`. Each side must be a full comparison: `block = 'B' OR 'D'` does not mean what it looks like. `IN ('B', 'D')` is a shorter way to say the same thing.

[[code-tabs]]

## Testing / Reflection

Check one row by hand: for Charu, `'D' = 'B'` is false and `'D' = 'D'` is true, so `OR` is true and she stays.

If nobody lives in B or D, the result is empty. Two students with the same name in one block are two people, so do not add `DISTINCT`.

**Time complexity:** every row is checked once, `O(n)`.

**Common mistakes:** `AND` in place of `OR`, writing `block <> 'A'`, and using a range that also takes block C.

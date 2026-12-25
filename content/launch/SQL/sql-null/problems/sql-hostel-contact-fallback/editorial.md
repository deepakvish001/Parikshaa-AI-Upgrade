## Problem

**For every student, pick the first phone number that exists: own, then parent, then guardian.**

In the sample, Bhumi has no phone of her own, so the warden dials her parent. Chhavi has both her own and a guardian number, and her own wins.

## Understand The Problem

`COALESCE` looks at its arguments from left to right and returns the first one that is not NULL. It returns NULL only when every argument is NULL.

> **Note:** The order of the arguments is the rule. Swap two of them and the query still runs, but the warden calls the wrong person.

## Coming Up With The Solution

Try four students: only own phone, only guardian phone, all three filled, and nothing filled.

**Why this example?** Each one ends at a different argument, so a missing or misplaced column shows up.

The last case needs a value that is never NULL. A fixed text as the final argument does that, because it is reached only when all boxes are empty.

## Writing The Solution

Write one `COALESCE` with three columns and the default, give it the name `contact`, and sort by `roll_no`. No `WHERE` is needed: every student must appear.

The second tab uses `IFNULL`, which takes exactly two arguments, so it has to be nested.

[[code-tabs]]

## Testing / Reflection

Check that a student with all boxes empty shows `no number` and not a blank. Two students may share a parent's number; both rows stay. An empty table gives no rows.

**Time complexity:** each row is read once, `O(n)`. Reading in primary key order avoids a separate sort.

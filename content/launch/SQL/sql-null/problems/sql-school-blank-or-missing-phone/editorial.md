## Problem

**List the students for whom neither phone box holds a number.**

In the sample, Bala and Dinesh are listed. Anu has an empty second box, but her main number works.

## Understand The Problem

An empty text is a real value of length zero. It is not NULL, so `IS NULL` is false for it.

> **Note:** NULL and `''` can look the same on screen. Ask how the data was entered before you trust either test.

## Coming Up With The Solution

Look at the pairs: both NULL, both `''`, one of each, and `''` with a good second number.

**Why this example?** The last pair breaks a `COALESCE` on the raw columns: it stops at `''`, which is not NULL, and never reaches the number.

So first make the two kinds of empty alike. `NULLIF(phone, '')` gives NULL for empty text and keeps any other value. After that, `COALESCE` picks a real number if there is one.

## Writing The Solution

Put the cleaned values inside `COALESCE` and test the result with `IS NULL`. Sort by `student_id`.

The second tab spells out the same rule with `AND` and `OR`. The brackets matter: without them `AND` binds first and the list is wrong.

[[code-tabs]]

## Testing / Reflection

Check a student with `''` in one box and NULL in the other: listed. Check one good number in either box: not listed. An empty table gives no rows.

**Time complexity:** every row is tested once, `O(n)`.

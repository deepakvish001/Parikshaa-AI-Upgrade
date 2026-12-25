## Problem

**Show the name and marks of students who scored 33 or more.**

In the sample, Anu with 71 and Chirag with 48 pass. Bala with 20 does not. The roll number is not part of the answer.

## Understand The Problem

`WHERE` checks each row, one at a time, and keeps the row only when the condition is true.

> **Note:** "33 or more" includes 33. Write it as `>=`. The sign `>` means strictly more.

## Coming Up With The Solution

Try the marks 32, 33, 34 and 100.

**Why this example?** It tests both sides of the pass mark. 32 fails, 33 and 34 pass, and 100 passes too, so no upper limit is needed.

## Writing The Solution

Choose the two columns and add one condition. The second tab says the same thing the other way round: not below 33.

[[code-tabs]]

## Testing / Reflection

If nobody reaches 33, the result is empty. Two students who share a name and marks are two rows, so do not add `DISTINCT`.

**Time complexity:** every row is checked once, `O(n)`.

Now read your condition aloud for one row: "keep this row if its marks are at least 33". If the sentence matches the question, the query is right.

**Common mistakes:** `>` in place of `>=`, adding an upper limit that nobody asked for, and removing rows that only look alike.

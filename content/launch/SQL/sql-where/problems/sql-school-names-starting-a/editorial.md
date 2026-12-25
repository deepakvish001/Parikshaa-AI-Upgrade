## Problem

**Show the name and class of students whose name starts with A.**

In the sample, Anita and Arjun are called. Rohit and Neel are not.

## Understand The Problem

We do not know the full names, only how they begin. So `=` cannot help: `name = 'A%'` looks for a name that is literally the two characters A and percent.

> **Note:** In a `LIKE` pattern, `%` means any number of characters, including none, and `_` means exactly one. SQLite's `LIKE` also ignores the case of English letters.

## Coming Up With The Solution

Think of the names Asha, Al, Aishwarya, Ravi and Meena.

**Why this example?** Al and Aishwarya show that the length must not matter. Ravi and Meena have an a inside, but do not start with A.

## Writing The Solution

Put the letter first and `%` after it: `'A%'`. A `%` in front as well would find the letter anywhere. The second tab uses a text range: from `'A'` up to, but not including, `'B'`.

[[code-tabs]]

## Testing / Reflection

For Arjun the pattern matches: A, then anything. For Rohit the first letter is R, so it does not.

If no name starts with A, the result is empty. Two students may share a name and class, and both must be called, so do not add `DISTINCT`.

**Time complexity:** every row is checked once, `O(n)`.

**Common mistakes:** `'%A%'` for "starts with", using `_` when the length is unknown, and writing `=` in place of `LIKE`.

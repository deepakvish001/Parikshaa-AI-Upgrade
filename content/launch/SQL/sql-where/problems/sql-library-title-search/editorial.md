## Problem

**List the books whose title contains `data` and whose shelf code is `CS-` plus exactly two characters.**

## Understand The Problem

`LIKE` compares text with a pattern. It has two wildcards, and every other character means itself.

- `%` matches any run of characters, even an empty one.
- `_` matches exactly one character.

> **Note:** In SQLite, `LIKE` ignores the case of English letters, so `DATA` and `data` both match.

## Coming Up With The Solution

The word may sit anywhere in the title, so we allow anything before it and anything after it: `'%data%'`.

The shelf code has a fixed length. `'CS-%'` would accept `CS-104`, so we write one underscore per character: `'CS-__'`.

**Why this example?** `metadata basics` on `CS-21` matches because the word is inside a longer word, while `Data Two` on `CS-123` does not, because its code is one character too long.

Both rules must hold, so they are joined with `AND`.

## Writing The Solution

The second tab does the same with a prefix pattern and a length check.

[[code-tabs]]

## Testing / Reflection

On the first sample, books 1 and 3 pass both tests. Book 2 fails the title and book 4 fails the shelf.

**Time complexity:** a pattern starting with `%` cannot use an index on `title`, so every row is read once: `O(n)` for the scan, plus `O(k log k)` to sort the `k` matches by `book_id` (the primary key order can make this free).

**Common mistakes:** `'data%'` (only titles that start with the word), `'%data %'` (the space is a real character), and `%` where `_` was needed.

**Use `%` for "anything here" and `_` for "one character here".**

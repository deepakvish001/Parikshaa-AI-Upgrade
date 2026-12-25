## Problem

List the transfers whose reference does not match one exact shape, and say whether the code is absent or wrong.

## Understand The Problem

The shape is fixed: `TXN-`, six digits, one capital letter. Case matters. A NULL or empty code is `missing`; every other bad code is `malformed`.

## Coming Up With The Solution

SQLite has two pattern operators. `LIKE` ignores the case of English letters, and its `_` accepts any character, so it cannot say "digit". `GLOB` is case-sensitive and supports character classes such as `[0-9]` and `[A-Z]`.

1. `'TXN-123456a'`. **Why this example?** `LIKE` would accept it.
2. `'TXN-1ABCDEB'`. **Why this example?** A pattern like `'TXN-[0-9]*[A-Z]'` accepts it, because `*` matches any run of characters.
3. A NULL reference. **Why this example?** `NULL NOT GLOB ...` is unknown, so `WHERE` silently drops the row.

So we write the class `[0-9]` six times, once per digit, and ask for NULL separately.

> **Note:** A `GLOB` pattern must match the whole value, so no extra length check is needed.

## Writing The Solution

Keep a row when `reference IS NULL` or it does not match the pattern, then label it with `CASE`. A second way checks the pieces: length 11, the prefix, the six characters with no non-digit (`'*[^0-9]*'`), and the last letter in range. Wrap that test in `COALESCE(..., 0)` so a NULL counts as invalid.

[[code-tabs]]

## Testing / Reflection

In the first sample, `'TXN-12345'` is too short and `'REF-123456B'` has the wrong prefix, so both are listed.

**Time complexity:** one scan, with a constant amount of matching per row: `O(N)`, plus `O(N log N)` if the rows need sorting (here the primary key already gives the order).

**Common mistakes:** using `LIKE` for a case-sensitive code, trusting `*` to mean "digits", and forgetting NULL.

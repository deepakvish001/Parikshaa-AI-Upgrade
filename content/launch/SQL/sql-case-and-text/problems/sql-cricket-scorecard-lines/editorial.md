## Problem

Glue several columns into one display line, with padding, initials, a not-out star and a `DNB` case.

## Understand The Problem

Every batter gets a line, even one who did not bat. Two values may be NULL: the middle name and the score. A duck (0 runs) is a real score and must print `0`, not `DNB`.

## Coming Up With The Solution

The `||` operator joins text, but **any NULL part makes the whole result NULL**.

1. A player with no middle name. **Why this example?** `substr(middle_name, 1, 1) || '.'` is NULL, which would wipe out the line. `COALESCE(..., '')` turns it into nothing.
2. Shirt 42. **Why this example?** Writing `'#00'` in front gives `#0042`. `printf('%03d', shirt_no)` pads to exactly three digits.
3. A score of 0. **Why this example?** It separates `runs IS NULL` from "no runs".

Note that `COALESCE` wraps the letter **and** the dot together, so a missing middle name leaves no stray dot.

> **Note:** Do not rely on `printf` for NULL text: it prints an empty string, so `printf('%s.', NULL)` still leaves a dot.

## Writing The Solution

Build the line left to right. A `CASE` chooses between `DNB` and the score, and a small inner `CASE` adds the star. Another way pads with `substr('00' || shirt_no, -3)`, which keeps the last three characters, and lets a NULL score fall back to `DNB` through `COALESCE`.

[[code-tabs]]

## Testing / Reflection

Shirt 7 in the first sample becomes `#007 M.S. Rao 45* (30)`.

**Time complexity:** one scan with constant string work per row (`O(N)`); the unique index on `shirt_no` gives the order, otherwise a sort costs `O(N log N)`.

**Common mistakes:** a NULL middle name erasing the line, fixed zero prefixes, and treating a duck as `DNB`.

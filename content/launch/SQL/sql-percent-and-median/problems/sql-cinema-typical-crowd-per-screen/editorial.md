## Problem

**Report the median seats sold for every screen, including screens with nothing to count.**

## Understand The Problem

SQLite has no `MEDIAN` here, so we find the middle ourselves. Order matters by value, not by date, and a NULL is not a zero.

> **Note:** A median is about positions in a sorted list. Decide what is in the list before you number it.

## Coming Up With The Solution

**Why this example?** Audi 1 has 40, 55, 90: one middle value, 55. Audi 2 has 20, 60, 60, 80: two middle values, both 60. One sample has an odd count, the other an even one.

Number each screen's values with `ROW_NUMBER()` and count them with `COUNT(*) OVER`. The middle positions are `(n + 1) / 2` and `(n + 2) / 2` in integer division. For `n = 5` both give 3; for `n = 4` they give 2 and 3. Averaging those rows handles both cases without any `CASE`.

## Writing The Solution

Remove NULLs before numbering, or they sit first in the sort and push the middle. Join from `screens` with `LEFT JOIN` and keep the position test in `ON`. The second tab finds the low and high middle values from running counts instead.

[[code-tabs]]

## Testing / Reflection

Try one show, two shows, all equal values, only NULL rows, and shows entered in a jumbled order.

**Time complexity:** sorting each screen's shows dominates: `O(S log S)` for `S` shows.

> **Note:** `AVG` returns a decimal, so two middles such as 21 and 34 give 27.5. Writing `SUM / COUNT` on integers would give 27.

**Common mistakes:** taking only one middle row, and numbering by show order.

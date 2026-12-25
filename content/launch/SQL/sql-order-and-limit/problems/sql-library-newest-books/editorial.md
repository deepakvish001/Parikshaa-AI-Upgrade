## Problem

**Show every book with the latest arrival on top.**

In the first sample, Kite Season arrived in January 2026, so it comes first. River Songs, from March 2025, comes last.

## Understand The Problem

All books stay. We show two columns and sort by the arrival date, from new to old. The dates are all different, so only one order is right.

> **Note:** There are three columns that look like "newness": the catalogue number, the printed year and the arrival date. Only `added_on` answers this question, so read the column names and their meanings before sorting.

## Coming Up With The Solution

**Why this example?** A library can get an old book today. A book printed in 1968 that arrived last week belongs at the top, so sorting by `published_year` is wrong.

Dates written as year-month-day can be compared as plain text: the year is compared first, then the month, then the day. So `'2026-01-20'` is larger than `'2025-11-02'`.

## Writing The Solution

`ORDER BY` sorts from small to large unless you say otherwise. Add `DESC` to go from large to small. The second query turns each date into a day number with `julianday` and sorts that.

[[code-tabs]]

## Testing / Reflection

Dry run: the dates 2025-03-10, 2025-11-02 and 2026-01-20 come out as 2026-01-20, 2025-11-02, 2025-03-10.

**Time complexity:** reading and sorting `n` rows is `O(n log n)`. The `unique` rule on `added_on` gives an index that SQLite can read backwards, avoiding the sort.

**Common mistakes:** leaving out `DESC`; sorting by `book_id` or `published_year`; adding `LIMIT`, which hides older books.

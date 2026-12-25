## Problem

**Merge each rider's status pings into spells with a start, an end and a duration.**

## Understand The Problem

Cleaning comes first. NULL pings carry no news, and two rows for one instant must become one before any comparison, or you get spells that never happened.

> **Note:** The end of a spell is not its own last row. It is the start of the next spell.

## Coming Up With The Solution

Take online at 09:00, online at 09:05, busy at 09:10 and online at 09:40. **Why this example?** It has a repeat that must merge and a status that returns, which must not merge. `GROUP BY status` would glue both online stretches together.

Compare each row with the one before it using `LAG`. Keep only rows where the status differs, including the first row, where `LAG` is NULL and `IS NOT` still answers true. Now each kept row is one spell: online 09:00, busy 09:10, online 09:40. `LEAD` over these rows gives the end.

## Writing The Solution

Rank rows per rider and instant by `log_id` descending and keep rank 1. Then `LAG`, filter, then `ROW_NUMBER` and `LEAD`. Partition every window by rider.

[[code-tabs]]

## Testing / Reflection

Test late uploads, a NULL ping between two equal statuses, and a spell crossing midnight. Seconds divided by 60 as integers rounds down. **Time complexity:** window sorts, `O(N log N)` for `N` rows.

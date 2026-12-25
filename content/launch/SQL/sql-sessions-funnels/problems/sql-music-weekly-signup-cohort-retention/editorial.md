## Problem

**For every weekly signup cohort, count how many listeners played again in each of the next three calendar weeks.**

## Understand The Problem

The cohort size comes from `listeners`, not from `plays`. A listener who never returns must still be counted in `signups`.

> **Note:** Week 1 is the next calendar week, not days 7 to 13 after each person's own signup.

## Coming Up With The Solution

Say someone signs up on Saturday 6 March. **Why this example?** A play on Monday 8 March is only 2 days later, yet it is in week 1. So first move every signup back to its Monday, then measure all weeks from that Monday. In SQLite, `strftime('%w', d)` gives 0 for Sunday, so `(w + 6) % 7` is the number of days since Monday. This works for Mondays and Sundays and across a new year, where week numbers restart.

## Writing The Solution

`LEFT JOIN` plays between Monday + 7 and Monday + 28, with the date test in `ON`, not in `WHERE`. Count `DISTINCT` listener ids with a `CASE` per week, because one person may play many songs. The outer join can then leave zeros but never lose a signup.

[[code-tabs]]

## Testing / Reflection

Test a Monday signup, a Sunday signup, plays on both edges of a week, a cohort with no plays at all and a new year. **Time complexity:** the join and grouping sorts, about `O(P log P)` for `P` plays.

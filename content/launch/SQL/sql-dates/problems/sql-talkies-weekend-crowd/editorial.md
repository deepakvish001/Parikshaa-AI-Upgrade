## Problem

**For every film, add up the tickets sold on Saturdays and Sundays, and separately the tickets sold on all other days.** Films with more weekend tickets come first.

## Understand The Problem

The table stores only a date, so the day of the week has to be worked out from it.

- Weekend means Saturday and Sunday. Friday is a weekday here.
- A NULL count adds nothing, but the film must still appear.
- A side with no shows is 0, not NULL.

> **Note:** `strftime` always returns **text**. `strftime('%w', d) IN (0, 6)` compares text with numbers, matches nothing and raises no error.

**Why this example?** A film with only weekday shows, next to a film with shows on both sides, tells you at once whether your query keeps zeros.

## Coming Up With The Solution

The first idea is two queries, one with a `WHERE` for weekends and one for weekdays, joined on the film. It works only for films present in both halves. A film that never played on a weekend drops out of an inner join.

The safer idea is to read every row once and decide, inside the sum, which side it belongs to. `strftime('%w', show_date)` gives `'0'` for Sunday up to `'6'` for Saturday. A `CASE` then adds the tickets to one column and 0 to the other. `COALESCE` turns a missing count into 0 before it reaches the sum.

A second way uses `julianday`: add 1.5, cut to an integer and take the remainder by 7. The remainder is again 0 for Sunday and 6 for Saturday.

## Writing The Solution

Group by `film`, build the two sums, then sort by the weekend column and the film name.

[[code-tabs]]

## Testing / Reflection

Check a film with only NULL counts (two zeros), two films with equal weekend totals (name decides), and 31 December to 1 January.

**Time complexity:** one scan of `N` shows, then a sort for grouping and for the final order, `O(N log N)`. Extra space is one group per film.

**Takeaway:** one pass with conditional sums keeps every group, so nothing gets lost.

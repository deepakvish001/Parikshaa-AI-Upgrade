## Problem

**For each electricity meter, compare the average units used on working days with the average on rest days.**

A rest day is a Saturday, a Sunday or a date listed in `holidays`.

## Understand The Problem

> **Note:** `strftime('%w', d)` returns **text** from `'0'` (Sunday) to `'6'` (Saturday). Compare it with `'0'` and `'6'`, not with numbers, and remember that there is no `'7'`.

- One date can appear twice in `holidays`, with two occasions. It is still one rest day.
- A NULL `units` is an unread meter. It is left out of the average, not treated as 0.
- A meter with no known reading of one kind gets NULL for it.

## Coming Up With The Solution

**Why this example?** Sample 1 has a weekend and a weekday holiday, so both routes into a rest day appear.

First mark each reading as rest or working. `EXISTS` asks only whether the date is a holiday, so two occasions never copy the reading. A plain join would copy it and tilt the average.

Then group by meter. A `CASE` with no `ELSE` gives NULL for the other kind of day, and `AVG` skips NULL. One pass gives both columns.

> **Note:** `SUM / COUNT` on integers cuts off the decimals. `AVG` does not.

## Writing The Solution

The first tab tags readings with `EXISTS`. The second builds one set of rest dates with `UNION`, which removes repeats, and finds the weekday with day-number arithmetic.

[[code-tabs]]

## Testing / Reflection

Try a date with two occasions, an unread meter, a meter read only on weekends and a holiday that falls on a Saturday.

**Time complexity:** with `N` readings and `H` holiday rows, the key of `holidays` starts with the date, so each lookup is `O(log H)`. Tagging is `O(N log H)`, and grouping is at most `O(N log N)`.

**Ask whether a day is special; do not join to every reason why.**

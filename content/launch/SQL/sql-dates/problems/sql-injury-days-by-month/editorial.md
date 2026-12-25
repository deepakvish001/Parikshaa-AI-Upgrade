## Problem

**For every cricketer, count the days missed through injury in each calendar month.**

One injury can run across several months, and two injuries can overlap.

## Understand The Problem

> **Note:** `back_on` is the first day the player is fit again, so it is not a missed day. The last missed day is one day earlier.

- A NULL `back_on` means the player is still out, so count up to `as_of`.
- Nothing after `as_of` is counted.
- A day covered by two injuries is one missed day.
- A month with no missed day gets no row.

## Coming Up With The Solution

**Why this example?** In sample 1, one absence crosses from September into October, so it cannot be booked to the month it started in.

Grouping by the month of `out_from` puts the whole spell in one month. Splitting into a first and a last month still forgets the months in the middle of a long spell.

The safe unit is the day. Turn each spell into one row per missed day with a recursive CTE. The first row is `out_from`; the final day is the earlier of `as_of` and the day before `back_on`. After that, the month of each row is easy.

`COUNT(DISTINCT day)` removes days that two spells share.

> **Note:** Group by year and month together. The month number alone mixes February of two different years.

## Writing The Solution

The first tab expands each spell. The second builds one calendar and asks, for each player and date, whether any spell covers it.

[[code-tabs]]

## Testing / Reflection

Try a spell of three months or more, a spell that starts after `as_of`, two overlapping spells and a leap February.

**Time complexity:** if the spells cover `T` days in total, expanding is `O(T)` and grouping with distinct days is `O(T log T)`. The calendar way costs about players × days × spells without a good index.

**Break periods into days, then group them any way you like.**

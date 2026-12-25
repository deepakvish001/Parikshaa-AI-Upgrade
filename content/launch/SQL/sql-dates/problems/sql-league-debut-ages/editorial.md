## Problem

**For every player who has played, give the first match date and the age in completed years on that date.** Youngest debutants come first.

## Understand The Problem

There are two steps: find one debut date per player, then turn two dates into an age.

- Age changes on the birthday, not on 1 January.
- A blank date of birth gives a NULL age, sorted last.
- Players who never played are left out, which an inner join does.

> **Note:** Group by `player_id`. Names repeat in real life, and a name is not a key.

**Why this example?** A debut the day before a birthday and one on the birthday differ by a single day, yet the rule must treat them differently.

## Coming Up With The Solution

`MIN(match_date)` per player gives the debut.

For the age, subtracting the two years is almost right. It counts one year too many when the birthday is still ahead. So compare only month and day: if the debut's `'%m-%d'` text is smaller than the birth's, subtract 1. A comparison in SQLite is already 0 or 1.

Dividing days by 365.25 looks neat, but leap days are not spread evenly over a person's life, so a birthday can come out as 18.998 years.

The leap-day rule needs no extra code. `'02-28'` is smaller than `'02-29'`, and `'03-01'` is not.

The second tab writes each date as a number such as 20260314. The difference divided by 10000, with integer division, is the age.

## Writing The Solution

A `debut` block, a join to `players`, and three sort keys. NULL sorts first by default, so sort on `debut_age IS NULL` before the age.

[[code-tabs]]

## Testing / Reflection

Try birthdays today and tomorrow, a 29 February birth, and namesakes.

**Time complexity:** grouping `M` appearances and sorting `P` players costs `O(M log M + P log P)`.

**Takeaway:** compare calendar parts; do not divide days.

## Problem

**List the accounts whose next anniversary falls within 30 days of today.**

An account opened on 29 February celebrates on 28 February when the year has no leap day.

## Understand The Problem

> **Note:** `date('2024-02-29', '+3 years')` gives `2027-03-01`, not 28 February. SQLite rolls a missing date forward.

- Today counts as 0 days left, and day 30 is included.
- The anniversary may be in next year, when today is in December.
- The opening day itself is not an anniversary.
- A NULL opening date is skipped.

## Coming Up With The Solution

**Why this example?** Sample 1 has an anniversary today and a 29 February account in a leap year.

A 30-day window can only reach this year or next year. So build both candidate years, and form the date in each one by gluing the year to the month and day of `opened_on`.

Only `02-29` needs care. Test the year: `strftime('%m', y || '-02-29')` is `'02'` in a leap year and `'03'` otherwise. In the second case use `02-28`.

Then keep candidates that are at least one year old and 0 to 30 days ahead.

> **Note:** Comparing only the month and day text breaks across 31 December.

## Writing The Solution

The first tab builds the two candidates. The second lists the 31 dates from today and matches them to accounts, treating 28 February of an ordinary year as 29 February too.

[[code-tabs]]

## Testing / Reflection

Run it late in December, late in February of both kinds of year, and on an opening day.

**Time complexity:** the first way makes two candidates per account, so for `N` accounts it is `O(N log N)` including the sort. The second joins `N` accounts with 31 dates, `O(31 N)`, then sorts.

**Decide the leap-day rule yourself; do not let the date function decide it.**

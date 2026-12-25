## Problem

**Make one line for each calendar month that appears in the data, with the number of values read and the rain they add up to.** All stations are pooled.

## Understand The Problem

The column is a full date, but the report is monthly. So every date must be shortened to the part that names its month.

- The year is part of that name.
- A 0 is a real reading. It is counted.
- A NULL is not a reading. It is not counted, but its month still appears.

> **Note:** Ask what makes two rows belong to the same group. Here it is "same year and same month", never "same month number".

**Why this example?** Days at both ends of a month, from two different years, show whether your groups are cut at the right places.

## Coming Up With The Solution

The tempting key is `strftime('%m', read_on)`. It gives `'07'` for every July ever recorded, so a report over two years silently merges them. No error appears, and on one year of test data the answer even looks right.

Keeping the year fixes it: `strftime('%Y-%m', read_on)` gives `'2025-07'`. This text also sorts in time order, because the year comes first and the month has two digits.

Now count and add. `COUNT(rain_mm)` counts only values, while `COUNT(*)` would count unread rows too. `SUM` of only NULLs is NULL, so wrap it in `COALESCE`. Do not remove NULL rows with `WHERE`, or a fully unread month disappears.

## Writing The Solution

One grouped query is enough. The second tab groups by two integers and builds the label with `printf`.

[[code-tabs]]

## Testing / Reflection

Try December followed by January, 29 February 2028, a month of zeros, and a month of NULLs.

**Time complexity:** one scan of `N` rows and a sort by the month text, `O(N log N)`. Extra space grows with the number of months.

**Takeaway:** a month without its year is not a month on the calendar.

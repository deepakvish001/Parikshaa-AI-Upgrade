## Problem

**For every doctor, count the bookings and the seen patients of 31 March and add up the money collected.**

## Understand The Problem

`doctors` decides which rows appear. `appointments` only supplies numbers, and a doctor may have none for that day.

> **Note:** Ask two questions of every condition: does it decide which rows of the second table match, or which rows of the result survive?

## Coming Up With The Solution

1. A doctor with seen and missed visits. **Why this example?** The counts differ, so one `COUNT` cannot serve both.
2. A doctor with visits only on other days. **Why this example?** A date test in `WHERE` deletes this doctor.
3. A doctor whose visits were all cancelled. **Why this example?** The doctor must stay, with 0.

The date decides what matches, so it goes in `ON`. The status decides what each column counts, so it goes inside `CASE`. `SUM` over nothing is NULL, so wrap it in `COALESCE`.

## Writing The Solution

The first query joins and then aggregates. The second totals the day first and joins the totals.

[[code-tabs]]

## Testing / Reflection

In the sample, Asha has 3 rows for the day: 3 booked, 2 seen, 800 collected. Chitra has one all-NULL row: every `CASE` gives NULL, so the counts are 0 and `COALESCE` turns the sum into 0.

The time complexity is about one scan of each table plus the grouping and the final sort, `O((D + A) log(D + A))` for `D` doctors and `A` appointments, with an index used for the join.

**Common mistakes:** the date in `WHERE`; dropping cancelled rows in `WHERE`; counting `fee` to count patients.

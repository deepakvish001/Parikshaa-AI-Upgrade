## Problem

**For every station, count dry, light, heavy and failed days side by side.**

## Understand The Problem

The result has one row per station, not per reading, and four counts in columns. The bands do not overlap: 63 is light and 64 is heavy.

> **Note:** A station with no readings must still appear, so `stations` is on the left.

## Coming Up With The Solution

1. A day with 63 mm and a day with 64 mm. **Why this example?** It checks both sides of the line.
2. A station that never sent a reading. **Why this example?** It tests the join and the failed count together.

A `WHERE` filter cannot help, because each column needs a different filter. Instead, keep all joined rows and let each column decide for itself: `SUM(CASE WHEN condition THEN 1 ELSE 0 END)` adds 1 only when the row is its kind.

The trap is the second example. `LEFT JOIN` gives the silent station one padded row, and in it `rain_mm` is NULL. Testing `rain_mm IS NULL` alone reports one failed day. Also require `r.station_id IS NOT NULL`.

## Writing The Solution

The first tab joins and then counts. The second counts `readings` first and joins the summary; there, `COALESCE` turns missing counts into 0.

[[code-tabs]]

## Testing / Reflection

In the first sample, Amboli's readings 0, 120 and 85 give 1 dry and 2 heavy days. Bhor gives 2 light and 1 failed.

**Time complexity:** the primary key of `readings` starts with `station_id`, so each station's rows are found by an index search. Then grouping adds them once, `O(N)`, and sorting the stations costs `O(S log S)`.

**One group, many questions: give each column its own CASE.**

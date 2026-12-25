## Problem

**For each station, average every temperature with the two readings before it.**

## Understand The Problem

The window is three **readings**, not three calendar days. Missing days are fine. A NULL temperature is a failed sensor, so it takes no place among the three and gets no output row.

> **Note:** `AVG` skips NULL, but a `ROWS` frame still counts the row that holds it. Three rows may then give only two temperatures.

## Coming Up With The Solution

**Why this example?** A station reads 24, 27, 21, then fails, then reads 30. The last average must use 27, 21 and 30.

First filter with `WHERE max_temp IS NOT NULL`. `WHERE` runs before window functions, so the frame only sees real readings. Then ask for two rows before plus the current row, separately for each station. At the start of a station the frame is simply shorter, and `AVG` divides by what it has.

> **Note:** The frame `3 PRECEDING` holds four rows. Count the current row too.

## Writing The Solution

The first tab uses the sliding frame. The second joins each reading to earlier ones and keeps those with fewer than three readings between them and now.

[[code-tabs]]

## Testing / Reflection

For that station the filtered temperatures are 24, 27, 21, 30. The averages are 24, 25.5, 24 and 26.

**Time complexity:** the window needs one sort, `O(N log N)`, and then slides over each station. The join version checks many earlier rows for every reading and is far slower on long histories.

Common mistakes: filtering after the window, dividing by 3 by hand, and dropping `PARTITION BY`.

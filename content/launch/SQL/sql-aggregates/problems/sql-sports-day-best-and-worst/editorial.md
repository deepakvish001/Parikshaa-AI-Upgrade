## Problem

**For the 100 m, report the fastest time, the slowest time and how many runners have no time.**

In the sample the finishers took 12.8, 13.5 and 12.1 seconds, and Bela did not finish. The answer is 12.1, 13.5 and 1.

## Understand The Problem

Fast means a small number, so the best time is the minimum.

> **Note:** `MIN` and `MAX` skip NULL. If every value is NULL, or there are no rows, they return NULL.

That is exactly what the task asks for, so the missing times need no replacement.

## Coming Up With The Solution

Take a race where both runners fell and have no time.

**Why this example?** It shows the danger of inventing values. If NULL is replaced with 0, the report claims someone ran in 0 seconds. If it is replaced with 100, a fake time of 100 appears.

Left alone, `MIN` and `MAX` give NULL, which honestly says there is no time. The number without a time is all rows minus filled times: `COUNT(*) - COUNT(time_seconds)`.

The event must match exactly. A pattern such as "starts with 100" also catches the 1000 m.

## Writing The Solution

Filter the event in `WHERE` and use three aggregates. The second tab counts missing times by summing a test, protected with `COALESCE` for the case of no rows.

[[code-tabs]]

## Testing / Reflection

Try no rows, only other events, equal times and a very slow race.

**Time complexity:** one scan of `n` rows, `O(n)`; an index on `event` and `time_seconds` can answer the two ends quickly.

**Common mistakes:** swapping `MIN` and `MAX`; replacing NULL; matching the event loosely.

**Let missing values stay missing unless the question gives them a meaning.**

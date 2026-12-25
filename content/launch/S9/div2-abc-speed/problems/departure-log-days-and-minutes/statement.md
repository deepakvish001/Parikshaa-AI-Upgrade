The station master of a small station writes down the time of every train that leaves platform 1, in order. He writes only the clock time in 24-hour form, `HH:MM`, and never the date.

You know this: every train leaves **after** the one before it, and **at most 24 hours** after it. So if a time is the same as the one above it, exactly 24 hours have passed.

**Find how many calendar days the log covers, and how many minutes passed from the first train to the last.** Count both the day of the first train and the day of the last one. A new day begins at `00:00`.

Write the function `logSpan(times)` (in Python and C: `log_span`) that returns the days and the minutes.

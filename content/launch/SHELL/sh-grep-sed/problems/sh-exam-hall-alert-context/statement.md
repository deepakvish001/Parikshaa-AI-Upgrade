A school records what happens in its exam hall as log lines: `HH:MM LEVEL message`. When there is an alert, the principal wants to see what happened just before and after it.

A line is an **alert line** if its level, the word right after the time, is exactly `ALERT`. The word `ALERT` inside a message does not count, and neither does a level such as `ALERTS`.

**Write the function `show_alerts`.** `$1` is `B` and `$2` is `A`; the log comes on standard input. Print every alert line with the `B` lines before it and the `A` lines after it (fewer at the start or end of the log), in the order of the log. Print each line at most once. Lines chosen by different alerts that touch or overlap form one block. Put a line `--` between two blocks that are not next to each other in the log, even when `A` and `B` are `0`. If there is no alert, the program prints `ALL CALM`.

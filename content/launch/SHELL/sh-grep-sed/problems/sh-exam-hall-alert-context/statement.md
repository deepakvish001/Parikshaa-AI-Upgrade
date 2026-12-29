**Write the function `show_alerts`** that prints every alert line of a log with the lines around it.

`$1` is `B` and `$2` is `A`; the log comes on standard input. Each log line is `HH:MM LEVEL message`.

A line is an **alert line** if its level, the word right after the time, is exactly `ALERT`. The word `ALERT` inside a message does not count, and neither does a level such as `ALERTS`.

- Print every alert line with the `B` lines before it and the `A` lines after it (fewer at the start or end), in log order.
- Print each line at most once. Chosen lines that touch or overlap form one block.
- Put a line `--` between two blocks that are not next to each other in the log, even when `A` and `B` are `0`.

If there is no alert, the program prints `ALL CALM`.

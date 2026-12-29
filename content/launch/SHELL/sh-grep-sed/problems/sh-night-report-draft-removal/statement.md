**Write the function `clean_report a b`** that removes two kinds of lines from a report.

It reads the report from standard input and prints the lines that survive, unchanged and in order.

1. The lines numbered `a` to `b` of the report, both included. The first line of the report is number 1.
2. Every **draft block**. A block starts at a line that is exactly `BEGIN DRAFT` and ends at the first later line that is exactly `END DRAFT`, both included. A block with no end runs to the end of the report.

The numbers `a` and `b` count the lines of the report **as it came in**, before anything is removed. `b` may be past the last line.

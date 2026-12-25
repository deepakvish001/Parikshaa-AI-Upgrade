## Problem

**Turn every bill line into one text such as `2 x Samosa = Rs 30`.**

In the first sample, 2 samosas at Rs 15 become `2 x Samosa = Rs 30`, and 3 teas at Rs 10 become `3 x Tea = Rs 30`.

## Understand The Problem

The output has one column and as many rows as the table. Nothing is filtered: a cancelled line shows 0 and a return shows a negative amount. Two equal lines are two real orders.

> **Note:** `+` adds numbers. To join text in SQLite, use `||`.

## Coming Up With The Solution

Break the wanted text into pieces: the quantity, the text ` x `, the item, the text ` = Rs `, and the amount. Join them in that order. Fixed pieces go in single quotes, and the spaces must be inside the quotes.

**Why this example?** The amount is the tricky piece. `||` runs before `*`, so without brackets SQL would first glue the text to `qty` and then multiply that text by the price. The answer becomes a number, not a line. Brackets around `qty * unit_price` fix it.

## Writing The Solution

Name the column `bill_line`. The second query uses `printf`, where `%d` stands for a whole number and `%s` for text.

[[code-tabs]]

## Testing / Reflection

Dry run on the row (Samosa, 2, 15): the amount is 30, and the pieces give `2 x Samosa = Rs 30`. Then check a return: -1 tea gives `-1 x Tea = Rs -10`.

**Time complexity:** one scan of `bill_lines`, `O(n)`. There is no sort, and an index would not help, because every row is read.

**Common mistakes:** adding `DISTINCT`, which loses repeated orders; filtering out cancelled lines; grouping by item, which merges separate lines.

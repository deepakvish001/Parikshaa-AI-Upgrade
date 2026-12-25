## Problem

**Total the deposit slips per branch, although the same code was typed in many ways.**

## Understand The Problem

`'ND01'`, `'nd01'` and `' ND01 '` are one branch. NULL, `''` and `'   '` are all "no code", shown as `'UNKNOWN'`.

> **Note:** A string of spaces is not NULL. `COALESCE` alone will not catch it.

- One row per clean code.
- Sort by `code`.

## Coming Up With The Solution

1. The same code typed in small letters and with a space after it. **Why this example?** It shows that grouping must happen after cleaning.
2. A slip with NULL and another with three spaces. **Why this example?** Both must land in one `'UNKNOWN'` row.

Clean from the inside out: `TRIM` cuts the spaces at both ends, `UPPER` makes capitals, `NULLIF(x, '')` turns an empty result into NULL, and `COALESCE` gives that NULL the name `'UNKNOWN'`.

Then group by the whole expression. A tempting wrong turn is to name the column `branch_code` or to write `GROUP BY branch_code`: that groups the typed text, and one branch appears in several rows.

## Writing The Solution

The first tab repeats the expression in `GROUP BY`. The second cleans in a CTE, so the outer query reads like an ordinary report.

[[code-tabs]]

## Testing / Reflection

In the first sample, `'  nd02'` becomes `ND02`, the NULL slip becomes `UNKNOWN`, and the two `ND01` slips add to 1200.

**Time complexity:** one scan with cheap string work per row, then grouping by sort, `O(N log N)`. An ordinary index on `branch_code` does not help, because we group by an expression.

**Clean first, group second.**

## Problem

**For each section, show how many books came back, how many of those were on time, and that share as a whole percentage.**

In the sample Fiction has 2 of 3 on time, so it scores 66, and History scores 0.

## Understand The Problem

> **Note:** A percentage is two counts and one division. Decide which rows belong in each count before writing any SQL.

- **Bottom number:** returned books only.
- **Top number:** returned on or before the due date.
- **Cut decimals:** 2 of 3 is 66, not 67.
- **Nothing returned:** NULL, because there is nothing to judge.

## Coming Up With The Solution

Take three returned books, two on time. The answer is 66.

**Why this example?** It is the smallest case where the order of the arithmetic matters. `2 / 3 * 100` gives 0, because SQLite divides two integers and throws the fraction away first. `100 * 2 / 3` gives `200 / 3`, which is 66.

`COUNT(returned_on)` counts only non-NULL dates, so it is the bottom number. For the top, a `CASE` gives 1 for an on-time return. A book still out makes the comparison unknown, so it falls to `ELSE 0`.

> **Note:** In SQLite, dividing by zero gives NULL, which is exactly what an untouched section needs.

## Writing The Solution

Group by `section` and write the three expressions, multiplying by 100 first. The second tab works in decimals and uses `CAST` to cut them, with `NULLIF` guarding the division.

[[code-tabs]]

## Testing / Reflection

Test a return on the due date (on time), a section with nothing back (0, 0, NULL), and shares of one third and two thirds (33 and 66).

**Time complexity:** one scan and a grouping, about `O(n log n)`.

**Common mistakes:** dividing before multiplying; `COUNT(*)` as the bottom number; `<` instead of `<=`; `ROUND`, which turns 66.7 into 67.

## Problem

**List, roll by roll, the ranges of label numbers that no scan covers.**

## Understand The Problem

A gap is not a row you have. It is the space between two numbers you do have. The tricky gaps are at the two ends of a roll, where one of those neighbours does not exist.

> **Note:** A roll with no scans must still appear, so start from `rolls`, not only from `scans`.

## Coming Up With The Solution

Take a roll from 1 to 8 with scans 3, 4, 4 and 7. **Why this example?** It has a gap at the start, one in the middle, one at the end and a repeated scan.

Add two imaginary scans: `first_no - 1` = 0 and `last_no + 1` = 9. The sorted distinct points are 0, 3, 4, 7, 9. Now every missing range lies between two neighbouring points `a` and `b` with `b > a + 1`, and it runs from `a + 1` to `b - 1`. That gives 1 to 2, 5 to 6 and 8 to 8. The two ends need no special case, and an unscanned roll has only the two imaginary points.

## Writing The Solution

Build the points with `UNION`, which also removes repeated scans. Filter misreads before they enter. Then `LEAD` gives each point its neighbour within the roll.

[[code-tabs]]

## Testing / Reflection

Check a roll of one label, a fully scanned roll (no row) and a misread just past `last_no`. **Time complexity:** the sort behind `UNION` and the window is `O(N log N)` for `N` scans. Numbers are never generated one by one, so a huge roll costs nothing extra.

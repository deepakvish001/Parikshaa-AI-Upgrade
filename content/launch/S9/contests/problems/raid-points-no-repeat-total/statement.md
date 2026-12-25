Coach Suman writes a practice sheet for her raider: `n` raids in a row, each with a target number of points.

The sheet must follow three rules:

- every target is a whole number from `1` to `k`;
- two raids next to each other never have the same target;
- the targets add up to exactly `s`.

**Print any sheet that follows all three rules, or `-1` if no such sheet exists.**

Write the function `buildSheet(n, k, s)` (in Python and C: `build_sheet`) that returns the targets.

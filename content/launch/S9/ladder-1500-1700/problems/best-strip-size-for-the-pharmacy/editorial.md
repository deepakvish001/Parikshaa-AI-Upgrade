## Problem

**Choose the strip size that makes the total cost smallest.**

```text
Input   Output
2 1     3 12
3 6
```

With needs 3 and 6 and packing 1, size 3 uses 1 + 2 strips at 4 rupees, which is 12. No other size from 1 to 6 is cheaper.

## Understand The Problem

- `a[i]` is the need of one patient, served in whole strips only.
- A strip of size `s` costs `s + h`.
- The answer is the size and then the cost.

> **Note:** A size above the largest need M still gives one strip each, at a higher price, so it never wins.

## Coming Up With The Solution

### Example 1: three patients and a packing cost of 2

Needs 2, 5, 7 and size 3. At least 1: 3 patients. At least 4: 2 patients. At least 7: 1 patient. So 6 strips at 5 rupees, cost 30. The direct count 1 + 2 + 3 is also 6.

**Why this example?** It shows the same strip count from two sides: patient by patient, or level by level.

### Brute force

For every size add the strips of every patient. That is 100000 sizes times 100000 patients.

### Optimal

A patient needs one strip for each of the points 0, s, 2s, ... below his need. So the total number of strips is the number of patients above 0, plus above s, plus above 2s, and so on. A suffix count gives each of these at once. Size s has about M / s such points, and the sum over all sizes is about M ln M, near 1.2 million steps. Price every size and keep the first best.

## Writing The Solution

Read the input, call `bestStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-strip-size-for-the-pharma-run]]

The time complexity is O(n + M log M) and the extra space is O(M).

Common mistake: trying only sizes that appear among the needs.

**When every divisor must be tried, look at its multiples: the total is only M ln M.**
